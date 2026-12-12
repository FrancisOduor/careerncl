"""
Recalculate for new grades: blank entry, new payment for the new grades, and the last
paid grades coming back if the recalculation is never paid for.
"""
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.utils import timezone

from career.models import CareerSubmission, SubmissionLockConfig
from career.tests import GRADES, CareerTestBase
from clusterpoints.models import UserKCSEResult
from payments.models import Payment, PaymentFeature
from payments.views import complete_payment

User = get_user_model()

NEW_GRADES = {k: 5 for k in GRADES}


def _enable(feature, price=50):
    PaymentFeature.objects.update_or_create(
        feature=feature, defaults={"label": feature, "price": price, "is_enabled": True}
    )


class RecalculateBase(CareerTestBase):
    def setUp(self):
        super().setUp()
        # A payer (the base class user is exempt from every gate)
        self.payer = User.objects.create_user(email='payer@example.com', password='Pass12345!x')
        self.client.force_login(self.payer)
        _enable('view_cluster_points')
        _enable('premium_career_report')
        for feature in ('cluster_calculator', 'degree_career', 'non_degree_career'):
            SubmissionLockConfig.objects.update_or_create(
                feature=feature, defaults={'lock_minutes': 5, 'is_enabled': True},
            )

    def pay(self, feature):
        payment = Payment.objects.create(user=self.payer, feature=feature, amount=50, status='pending')
        complete_payment(payment, mpesa_code='TGH4ABC123')
        return payment

    def sub(self, feature):
        return CareerSubmission.objects.get(user=self.payer, feature=feature)

    def abandon(self, feature):
        """Age an unpaid recalculation past grace + the revert window."""
        CareerSubmission.objects.filter(user=self.payer, feature=feature).update(
            lock_at=timezone.now() - timedelta(minutes=CareerSubmission.ABANDON_REVERT_MINUTES + 1),
        )


class CalculatorRecalculateTests(RecalculateBase):
    FEATURE = CareerSubmission.FEATURE_CALCULATOR

    def paid_session(self):
        self.client.post('/clusterpoints/calculator/', self.grades_post())
        return self.pay('view_cluster_points')

    def test_recalculate_keeps_paid_session_and_opens_blank_form(self):
        payment = self.paid_session()
        old_total = UserKCSEResult.objects.get(user=self.payer).total_points
        r = self.client.post('/clusterpoints/recalculate/')
        self.assertRedirects(r, '/clusterpoints/calculator/', fetch_redirect_response=False)
        sub = self.sub(self.FEATURE)
        self.assertEqual((sub.status, sub.unlocked_by_payment_id), ('pending', payment.pk))
        r = self.client.get('/clusterpoints/calculator/')
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.context['form'].initial, {})
        self.assertEqual(r.context['results'], [])
        self.assertEqual(UserKCSEResult.objects.get(user=self.payer).total_points, old_total)

    def test_new_grades_need_payment_and_park_the_paid_session(self):
        payment = self.paid_session()
        self.client.post('/clusterpoints/recalculate/')
        r = self.client.post('/clusterpoints/calculator/', self.grades_post(NEW_GRADES))
        self.assertEqual(r.status_code, 200)
        self.assertTrue(r.context['is_results_locked'])
        sub = self.sub(self.FEATURE)
        self.assertIsNone(sub.unlocked_by_payment_id)
        self.assertEqual(sub.grades_json, NEW_GRADES)
        self.assertEqual((sub.previous_grades_json, sub.previous_payment_id), (GRADES, payment.pk))

    def test_paying_for_new_grades_unlocks_them_and_drops_the_old_session(self):
        self.paid_session()
        self.client.post('/clusterpoints/recalculate/')
        self.client.post('/clusterpoints/calculator/', self.grades_post(NEW_GRADES))
        new_payment = self.pay('view_cluster_points')
        sub = self.sub(self.FEATURE)
        self.assertEqual(sub.unlocked_by_payment_id, new_payment.pk)
        self.abandon(self.FEATURE)
        r = self.client.get('/clusterpoints/calculator/')
        self.assertFalse(r.context['is_results_locked'])
        self.assertEqual(self.sub(self.FEATURE).grades_json, NEW_GRADES)

    def test_unpaid_recalculation_reverts_to_paid_grades_after_the_window(self):
        payment = self.paid_session()
        old_total = UserKCSEResult.objects.get(user=self.payer).total_points
        self.client.post('/clusterpoints/recalculate/')
        self.client.post('/clusterpoints/calculator/', self.grades_post(NEW_GRADES))
        self.assertNotEqual(UserKCSEResult.objects.get(user=self.payer).total_points, old_total)
        self.abandon(self.FEATURE)
        r = self.client.get('/clusterpoints/calculator/')
        self.assertEqual(r.status_code, 200)
        self.assertFalse(r.context['is_results_locked'])
        sub = self.sub(self.FEATURE)
        self.assertEqual((sub.grades_json, sub.unlocked_by_payment_id, sub.status), (GRADES, payment.pk, 'locked'))
        self.assertIsNone(sub.previous_grades_json)
        self.assertEqual(UserKCSEResult.objects.get(user=self.payer).total_points, old_total)

    def test_no_revert_inside_the_window_or_with_payment_in_flight(self):
        self.paid_session()
        self.client.post('/clusterpoints/recalculate/')
        self.client.post('/clusterpoints/calculator/', self.grades_post(NEW_GRADES))
        CareerSubmission.objects.filter(user=self.payer, feature=self.FEATURE).update(
            lock_at=timezone.now() - timedelta(minutes=5))
        self.client.get('/clusterpoints/calculator/')
        self.assertEqual(self.sub(self.FEATURE).grades_json, NEW_GRADES)
        # Past the window, but an STK push is still pending
        self.abandon(self.FEATURE)
        Payment.objects.create(user=self.payer, feature='view_cluster_points', amount=50, status='pending')
        self.client.get('/clusterpoints/calculator/')
        self.assertEqual(self.sub(self.FEATURE).grades_json, NEW_GRADES)

    def test_editing_an_unpaid_recalculation_keeps_the_same_paid_session(self):
        payment = self.paid_session()
        self.client.post('/clusterpoints/recalculate/')
        self.client.post('/clusterpoints/calculator/', self.grades_post(NEW_GRADES))
        self.client.post('/clusterpoints/calculator/', self.grades_post({k: 6 for k in GRADES}))
        sub = self.sub(self.FEATURE)
        self.assertEqual((sub.previous_grades_json, sub.previous_payment_id), (GRADES, payment.pk))

    def test_recalculate_with_nothing_paid_just_clears_the_session(self):
        self.client.post('/clusterpoints/calculator/', self.grades_post())
        self.client.post('/clusterpoints/recalculate/')
        self.assertFalse(CareerSubmission.objects.filter(user=self.payer, feature=self.FEATURE).exists())

    def test_stale_recalculate_flag_is_dropped_once_entry_window_closes(self):
        self.paid_session()
        self.client.post('/clusterpoints/recalculate/')
        CareerSubmission.objects.filter(user=self.payer, feature=self.FEATURE).update(
            lock_at=timezone.now() - timedelta(seconds=1))
        r = self.client.get('/clusterpoints/calculator/')
        self.assertEqual(r.status_code, 200)
        self.assertTrue(r.context['results'])
        self.assertNotIn('calc_recalc_pending', self.client.session)

    def test_eligible_courses_recalculate_button_posts_to_recalculate(self):
        self.paid_session()
        r = self.client.get('/clusterpoints/eligible/')
        self.assertContains(r, 'action="/clusterpoints/recalculate/"')


class SharedResultTests(RecalculateBase):

    def test_calculator_shows_its_own_paid_grades_not_the_engines(self):
        from clusterpoints.services import compute_aggregate_total
        self.client.post('/clusterpoints/calculator/', self.grades_post())
        self.pay('view_cluster_points')
        paid_total = compute_aggregate_total(GRADES)
        # The engine saves different (unpaid) grades over the shared KCSE result
        self.client.post('/career/degree/calculate/', self.grades_post(NEW_GRADES))
        self.assertNotEqual(UserKCSEResult.objects.get(user=self.payer).total_points, paid_total)
        r = self.client.get('/clusterpoints/calculator/')
        self.assertEqual(r.context['total_points'], paid_total)
        self.assertTrue(r.context['results'])
        self.assertFalse(r.context['is_results_locked'])

    def test_calculator_unchanged_when_shared_result_matches(self):
        self.client.post('/clusterpoints/calculator/', self.grades_post())
        self.pay('view_cluster_points')
        r = self.client.get('/clusterpoints/calculator/')
        self.assertIsNotNone(r.context['kcse_result'])
        self.assertTrue(r.context['results'])


class DegreeRecalculateTests(RecalculateBase):
    FEATURE = CareerSubmission.FEATURE_DEGREE

    def paid_session(self):
        self.client.post('/career/degree/calculate/', self.grades_post())
        return self.pay('premium_career_report')

    def test_recalculate_opens_blank_form_and_keeps_paid_session(self):
        payment = self.paid_session()
        r = self.client.post('/career/submission/recalculate/')
        self.assertRedirects(r, '/career/degree/calculate/', fetch_redirect_response=False)
        sub = self.sub(self.FEATURE)
        self.assertEqual((sub.status, sub.unlocked_by_payment_id), ('pending', payment.pk))
        r = self.client.get('/career/degree/calculate/')
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.context['form'].initial, {})
        # Blank only for the first visit after Recalculate
        r = self.client.get('/career/degree/calculate/')
        self.assertTrue(r.context['form'].initial)

    def test_new_grades_are_gated_and_old_session_parked(self):
        payment = self.paid_session()
        self.client.post('/career/submission/recalculate/')
        r = self.client.post('/career/degree/calculate/', self.grades_post(NEW_GRADES))
        self.assertRedirects(r, '/career/degree/options/', fetch_redirect_response=False)
        sub = self.sub(self.FEATURE)
        self.assertIsNone(sub.unlocked_by_payment_id)
        self.assertEqual((sub.previous_grades_json, sub.previous_payment_id), (GRADES, payment.pk))
        r = self.client.get('/career/results/')
        self.assertTrue(r.context['is_locked'])

    def test_unpaid_recalculation_reverts_session_and_results(self):
        payment = self.paid_session()
        old_single = self.client.session['career_cluster_pts_single']
        self.client.post('/career/submission/recalculate/')
        self.client.post('/career/degree/calculate/', self.grades_post(NEW_GRADES))
        self.assertNotEqual(self.client.session['career_cluster_pts_single'], old_single)
        self.abandon(self.FEATURE)
        r = self.client.get('/career/results/')
        self.assertEqual(r.status_code, 200)
        self.assertFalse(r.context['is_locked'])
        self.assertEqual(self.client.session['career_cluster_pts_single'], old_single)
        sub = self.sub(self.FEATURE)
        self.assertEqual((sub.grades_json, sub.unlocked_by_payment_id), (GRADES, payment.pk))


class NonDegreeRecalculateTests(RecalculateBase):
    FEATURE = CareerSubmission.FEATURE_NON_DEGREE

    def paid_session(self):
        self.client.post('/career/input/diploma/', self.grades_post())
        return self.pay('premium_career_report')

    def test_recalculate_flow_and_revert(self):
        payment = self.paid_session()
        old_mean = self.client.session['career_mean_grade']
        r = self.client.post('/career/submission/recalculate/', {'pathway': 'diploma'})
        self.assertRedirects(r, '/career/input/diploma/', fetch_redirect_response=False)
        self.assertEqual(self.sub(self.FEATURE).unlocked_by_payment_id, payment.pk)
        r = self.client.get('/career/input/diploma/')
        self.assertEqual(r.context['form'].initial, {})

        self.client.post('/career/input/diploma/', self.grades_post(NEW_GRADES))
        sub = self.sub(self.FEATURE)
        self.assertIsNone(sub.unlocked_by_payment_id)
        self.assertEqual(sub.previous_payment_id, payment.pk)
        self.assertNotEqual(self.client.session['career_mean_grade'], old_mean)

        self.abandon(self.FEATURE)
        r = self.client.get('/career/results/')
        self.assertEqual(r.status_code, 200)
        self.assertFalse(r.context['is_locked'])
        self.assertEqual(self.client.session['career_mean_grade'], old_mean)
        self.assertEqual(self.sub(self.FEATURE).grades_json, GRADES)
