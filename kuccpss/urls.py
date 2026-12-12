"""
URL configuration for kuccpss project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.views.generic import RedirectView
from django.conf import settings
from django.conf.urls.static import static
from django.http import FileResponse, HttpResponse
from django.views.generic import TemplateView
from django.contrib.sitemaps.views import sitemap
from django.views.decorators.cache import cache_page
import os
from accounts.views import public_home_view, email_lead_capture
from kuccpss.api_views import ClusterListView, ClusterDetailView, InstitutionTypeListView, InstitutionListView, InstitutionDetailView, CourseListView, CourseDetailView, ClusterCalculateView, ResourceListView, FAQListView, SuccessStoryListView, RegisterView, MeView, MentorListView, PaymentFeatureListView, SavedCourseListView, ShortlistListView, NotificationListView, AffiliateListView, api_ping
from kuccpss.search_views import api_search_suggest, api_search_terms
from kuccpss.sitemaps import sitemaps


def serve_sw(_request):
    candidates = []
    if settings.STATIC_ROOT:
        candidates.append(os.path.join(settings.STATIC_ROOT, 'js', 'sw.js'))
    for d in getattr(settings, 'STATICFILES_DIRS', []):
        candidates.append(os.path.join(d, 'js', 'sw.js'))
    for sw_path in candidates:
        if os.path.exists(sw_path):
            return FileResponse(open(sw_path, 'rb'), content_type='application/javascript',
                                headers={'Service-Worker-Allowed': '/'})
    from django.http import Http404
    raise Http404('sw.js not found')

def health_check(_request):
    import json
    import time
    from django.db import connection
    t0 = time.perf_counter()
    try:
        # A real round-trip, not just ensure_connection(): a reused connection can
        # look open while the server behind it is gone.
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        db_ok = True
    except Exception:
        db_ok = False
    db_ms = round((time.perf_counter() - t0) * 1000, 1)
    status = 200 if db_ok else 503
    payload = {"status": "ok" if db_ok else "degraded", "db": db_ok, "db_ms": db_ms}
    return HttpResponse(json.dumps(payload), content_type="application/json", status=status)


def serve_robots(request):
    from django.template.loader import render_to_string
    content = render_to_string('robots.txt', request=request)
    return HttpResponse(content, content_type='text/plain')

def serve_llms(request):
    from django.template.loader import render_to_string
    content = render_to_string('llms.txt', request=request)
    return HttpResponse(content, content_type='text/plain; charset=utf-8')

handler404 = 'django.views.defaults.page_not_found'
handler500 = 'django.views.defaults.server_error'

urlpatterns = [
    path('health/', health_check, name='health_check'),
    path('sw.js', serve_sw, name='service_worker'),
    path('robots.txt', serve_robots, name='robots_txt'),
    path('llms.txt', serve_llms, name='llms_txt'),
    # ~2,900 URLs take several seconds to build; cache so Googlebot doesn't time out.
    path('sitemap.xml', cache_page(60 * 60 * 6)(sitemap), {'sitemaps': sitemaps},
         name='django.contrib.sitemaps.views.sitemap'),
    path('offline/', TemplateView.as_view(template_name='offline.html'), name='offline'),
    path('cn-staff/', admin.site.urls),
    path('accounts/', include('accounts.urls')),
    path("accounts/", include("allauth.urls")),
    path('', public_home_view, name='home'),
    path('clusterpoints/', include('clusterpoints.urls', namespace='clusterpoints')),
    path('clusters/', include('clusters.urls', namespace='clusters')),
    path('institutions/', include('institutions.urls', namespace='institutions')),
    path('courses/', include('courses.urls', namespace='courses')),
    path('career.html', RedirectView.as_view(url='/career/', permanent=True)),
    # Old PWA start_url and bookmarks — installed apps keep the cached manifest.
    path('dashboard/', RedirectView.as_view(url='/accounts/dashboard/', permanent=True, query_string=True)),
    path('career/', include('career.urls', namespace='career')),
    path('resources/', include('resources.urls', namespace='resources')),
    path('predictor/', include('predictor.urls', namespace='predictor')),
    path('payments/', include('payments.urls', namespace='payments')),
    path('api/search/', api_search_suggest, name='api_search_suggest'),
    path('api/search/terms/', api_search_terms, name='api_search_terms'),
    path('api/v1/ping/', api_ping, name='api_ping'),
    path('api/v1/auth/register/', RegisterView.as_view(), name='api_register'),
    path('api/v1/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/v1/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/v1/auth/me/', MeView.as_view(), name='api_me'),
    path('api/v1/saved-courses/', SavedCourseListView.as_view(), name='api_saved_courses'),
    path('api/v1/shortlist/', ShortlistListView.as_view(), name='api_shortlist'),
    path('api/v1/notifications/', NotificationListView.as_view(), name='api_notifications'),
    path('api/v1/affiliates/', AffiliateListView.as_view(), name='api_affiliates'),
    path('api/v1/clusters/', ClusterListView.as_view(), name='api_clusters'),
    path('api/v1/clusters/calculate/', ClusterCalculateView.as_view(), name='api_cluster_calculate'),
    path('api/v1/clusters/<slug:slug>/', ClusterDetailView.as_view(), name='api_cluster_detail'),
    path('api/v1/institution-types/', InstitutionTypeListView.as_view(), name='api_institution_types'),
    path('api/v1/institutions/', InstitutionListView.as_view(), name='api_institutions'),
    path('api/v1/institutions/<slug:slug>/', InstitutionDetailView.as_view(), name='api_institution_detail'),
    path('api/v1/courses/', CourseListView.as_view(), name='api_courses'),
    path('api/v1/courses/<slug:slug>/', CourseDetailView.as_view(), name='api_course_detail'),
    path('api/v1/resources/', ResourceListView.as_view(), name='api_resources'),
    path('api/v1/faqs/', FAQListView.as_view(), name='api_faqs'),
    path('api/v1/success-stories/', SuccessStoryListView.as_view(), name='api_success_stories'),
    path('api/v1/mentors/', MentorListView.as_view(), name='api_mentors'),
    path('api/v1/payment-features/', PaymentFeatureListView.as_view(), name='api_payment_features'),
    path('api/email-lead/', email_lead_capture, name='email_lead_capture'),
    path('analytics/', include('analytics.urls', namespace='analytics')),
    path('mentorship/', include('mentorship.urls', namespace='mentorship')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

if settings.DEBUG:
    from django.views.defaults import page_not_found, server_error
    urlpatterns += [
        path('errors/404/', lambda r: page_not_found(r, None)),
        path('errors/500/', lambda r: server_error(r)),
    ]
