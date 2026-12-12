from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import TestCase, override_settings
from django.urls import reverse


@override_settings(TURNSTILE_ENABLED=False)
class LoginNextRedirectTests(TestCase):
    def setUp(self):
        cache.clear()
        self.user = get_user_model().objects.create_user(email="a@example.com", password="pass12345!X")

    def _login(self, nxt):
        return self.client.post(reverse("accounts:login"), {"email": "a@example.com", "password": "pass12345!X", "next": nxt})

    def test_follows_same_site_path(self):
        self.assertRedirects(self._login("/mentorship/"), "/mentorship/", fetch_redirect_response=False)

    def test_rejects_external_and_protocol_relative(self):
        for bad in ("https://evil.example/", "//evil.example/", "/accounts/logout/"):
            cache.clear()
            self.assertRedirects(self._login(bad), reverse("accounts:dashboard"), fetch_redirect_response=False)
