from __future__ import annotations

import time

from django.shortcuts import render
from django.core.paginator import Paginator

from courses.models import CourseOffering, CourseType
from .services import (
    predict_cutoff, eligibility, is_private_offering,
    TREND_ICON, TREND_COLOR, TREND_TIP,
    KUCCPS_NAMES, calc_to_kuccps,
)


# ── helpers ───────────────────────────────────────────────────────────────────

def _cluster_scores_from_request(request) -> dict[int, float]:
    """Pull cluster scores (calc numbers 101–118) from DB (auth) or session (guest)."""
    scores = {}

    if request.user.is_authenticated:
        from clusterpoints.models import UserKCSEResult
        latest = UserKCSEResult.objects.filter(user=request.user).order_by("-created_at").first()
        if latest:
            for cr in latest.cluster_results.select_related("cluster").all():  # type: ignore[attr-defined]
                if cr.cluster and cr.cluster.number:
                    scores[cr.cluster.number] = float(cr.cluster_points)
    else:
        guest = request.session.get("guest_calc", {})
        named = guest.get("named_points", {})
        if named:
            from clusterpoints.services import calculate_clusters_anonymous
            results = calculate_clusters_anonymous(named)
            for r in results:
                if r.cluster and r.cluster.number:
                    scores[r.cluster.number] = float(r.cluster_points)

    return scores


_ROWS_TTL = 300
_ROWS_MAX = 32
_rows_cache: dict = {}  # filter key -> (expires_at, rows); per-process, no pickling


def _base_rows(query, kuccps_cluster, course_type_slug):
    """Score-independent prediction rows. Enriching every offering is the slow part
    of the page, so cache it briefly per filter combination."""
    key = (query, kuccps_cluster, course_type_slug)
    now = time.monotonic()
    hit = _rows_cache.get(key)
    if hit and hit[0] > now:
        return hit[1]

    qs = (
        CourseOffering.objects
        .select_related("course", "institution__institution_type", "course__cluster", "course__course_type")
        .exclude(cutoff_points__isnull=True)
        .order_by("course__name", "institution__name")
    )
    if query:
        qs = qs.filter(course__name__icontains=query)
    if kuccps_cluster:
        qs = qs.filter(course__cluster__number=kuccps_cluster + 100)
    if course_type_slug:
        qs = qs.filter(course__course_type__slug=course_type_slug)

    rows = []
    for o in qs:
        pred = predict_cutoff(o.cutoff_points, is_private_offering(o))
        if pred is None:
            continue

        # Courses link straight to calculator clusters 101–118 (KUCCPS 1–18)
        calc_num = o.course.cluster.number if o.course.cluster else None
        kuccps_num = calc_to_kuccps(calc_num) if calc_num else None

        pred["trend_icon"]  = TREND_ICON[pred["trend"]]
        pred["trend_color"] = TREND_COLOR[pred["trend"]]
        pred["trend_tip"]   = TREND_TIP[pred["trend"]]

        rows.append({
            "offering":    o,
            "course":      o.course,
            "institution": o.institution,
            "pred":        pred,
            "calc_num":    calc_num,
            "kuccps_num":  kuccps_num,
            "kuccps_name": KUCCPS_NAMES.get(kuccps_num, "") if kuccps_num else "",
        })

    if len(_rows_cache) >= _ROWS_MAX:
        _rows_cache.clear()
    _rows_cache[key] = (now + _ROWS_TTL, rows)
    return rows


def _all_offerings_with_pred(query="", kuccps_cluster=None, course_type_slug="",
                              student_scores: dict | None = None):
    """Return enriched rows with prediction data, KUCCPS cluster numbers, and eligibility."""
    rows = []
    for base in _base_rows(query, kuccps_cluster, course_type_slug):
        calc_num = base["calc_num"]
        score = None
        elig  = None
        if student_scores and calc_num and calc_num in student_scores:
            score = student_scores[calc_num]
            elig  = eligibility(score, base["pred"])
        rows.append({**base, "score": score, "elig": elig})
    return rows


def _filter_by_status(rows, status_filter):
    if not status_filter:
        return rows
    wanted = status_filter.lower()
    return [r for r in rows if r["elig"] and r["elig"]["key"].lower() == wanted]


# ── Standalone predictor page ─────────────────────────────────────────────────

def predictor_index(request):
    query            = request.GET.get("q", "").strip()
    cluster_param    = request.GET.get("cluster", "").strip()
    course_type_slug = request.GET.get("type", "").strip()
    status_filter    = request.GET.get("status", "").strip()

    kuccps_cluster = int(cluster_param) if cluster_param.isdigit() else None

    student_scores = _cluster_scores_from_request(request)

    all_rows_for_counts = _all_offerings_with_pred(
        query=query,
        kuccps_cluster=kuccps_cluster,
        course_type_slug=course_type_slug,
        student_scores=student_scores or None,
    )
    rows = _filter_by_status(all_rows_for_counts, status_filter)

    # Eligibility counts (over rows before the status filter)
    elig_counts = {}
    if student_scores:
        for r in all_rows_for_counts:
            if r["elig"]:
                lbl = r["elig"]["key"]
                elig_counts[lbl] = elig_counts.get(lbl, 0) + 1

    paginator = Paginator(rows, 30)
    page_obj  = paginator.get_page(request.GET.get("page", 1))

    # Build 18-cluster list for dropdown
    kuccps_clusters = [{"number": n, "name": name} for n, name in KUCCPS_NAMES.items()]
    course_types    = CourseType.objects.all()
    has_scores   = bool(student_scores)
    _key_to_label = {
        "HighLikelihood": "High Likelihood",
        "Likely":         "Likely",
        "Borderline":     "Borderline",
        "Unlikely":       "Unlikely",
    }
    status_label = _key_to_label.get(status_filter, status_filter)

    return render(request, "predictor/index.html", {
        "page_obj":         page_obj,
        "query":            query,
        "cluster_num":      cluster_param,
        "course_type_slug": course_type_slug,
        "status_filter":    status_filter,
        "status_label":     status_label,
        "kuccps_clusters":  kuccps_clusters,
        "course_types":     course_types,
        "has_scores":       has_scores,
        "student_scores":   student_scores,
        "total_count":      paginator.count,
        "elig_counts":      elig_counts,
    })
