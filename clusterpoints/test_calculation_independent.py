"""Independent calculation checks with hand-computed expected values.

Unlike the formula tests in tests.py, expected numbers here are hard-coded
(worked out by hand), so they fail if the implementation drifts.
"""
from django.test import SimpleTestCase

from clusterpoints.services import (
    GRADE_MIDPOINT_MARKS, _weighted_cp, aggregate_subjects, compute_aggregate_total,
)


class AggregateTests(SimpleTestCase):
    def test_max_aggregate_is_84(self):
        pts = {s: 12 for s in ['Mathematics', 'English', 'Kiswahili', 'Biology',
                               'Chemistry', 'Physics', 'Geography', 'History']}
        self.assertEqual(compute_aggregate_total(pts), 84)

    def test_typical_candidate(self):
        # Maths 12 + best language (Kiswahili 11) + top 5 of
        # {English 10, Bio 9, Chem 8, Phys 7, Geo 6, CRE 5, Hist 4} = 10+9+8+7+6 = 40
        pts = {'Mathematics': 12, 'English': 10, 'Kiswahili': 11, 'Biology': 9,
               'Chemistry': 8, 'Physics': 7, 'Geography': 6, 'CRE': 5, 'History': 4}
        self.assertEqual(compute_aggregate_total(pts), 63)

    def test_exactly_seven_subjects(self):
        pts = {'Mathematics': 6, 'English': 5, 'Kiswahili': 4, 'Biology': 3,
               'Chemistry': 3, 'CRE': 2, 'History': 1}
        # 6 + 5 + (4+3+3+2+1)
        self.assertEqual(compute_aggregate_total(pts), 24)

    def test_losing_language_returns_to_pool(self):
        pts = {'Mathematics': 1, 'English': 12, 'Kiswahili': 11, 'Biology': 1,
               'Chemistry': 1, 'Physics': 1, 'Geography': 1, 'History': 1}
        # 1 + 12 + (Kiswahili 11 + 1+1+1+1)
        self.assertEqual(compute_aggregate_total(pts), 28)

    def test_math_is_always_counted_even_if_lowest(self):
        pts = {'Mathematics': 1, 'English': 12, 'Kiswahili': 12, 'Biology': 12,
               'Chemistry': 12, 'Physics': 12, 'Geography': 12, 'History': 12}
        names = [n for n, _ in aggregate_subjects(pts)]
        self.assertIn('Mathematics', names)
        self.assertEqual(len(names), 7)
        self.assertEqual(compute_aggregate_total(pts), 73)

    def test_input_not_mutated(self):
        pts = {'Mathematics': 5, 'English': 5, 'Kiswahili': 5}
        compute_aggregate_total(pts)
        self.assertEqual(len(pts), 3)


class ClusterFormulaTests(SimpleTestCase):
    """48 * sqrt((core_marks/400) * (agg/84)), cap 48 (repo rule, DECISIONS.md #2)."""

    def test_exact_half(self):
        # core marks 200 -> 0.5; agg 42 -> 0.5; sqrt(0.25)=0.5; 48*0.5 = 24
        self.assertEqual(GRADE_MIDPOINT_MARKS[6], 50.0)
        self.assertEqual(_weighted_cp([6, 6, 6, 6], 42), 24.0)

    def test_all_a(self):
        self.assertEqual(_weighted_cp([12] * 4, 84), 45.587)

    def test_mixed_core(self):
        # marks 77.5+71+66+60 = 274.5 ; agg 63
        self.assertEqual(_weighted_cp([11, 10, 9, 8], 63), 34.436)

    def test_all_e(self):
        # marks 56 ; agg 24
        self.assertEqual(_weighted_cp([1] * 4, 24), 9.6)

    def test_monotonic_in_aggregate_and_core(self):
        self.assertLess(_weighted_cp([9, 9, 9, 9], 50), _weighted_cp([9, 9, 9, 9], 51))
        self.assertLess(_weighted_cp([9, 9, 9, 8], 60), _weighted_cp([9, 9, 9, 9], 60))

    def test_never_above_cap(self):
        self.assertLessEqual(_weighted_cp([12] * 4, 200), 48.0)
