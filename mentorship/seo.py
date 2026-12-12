import json

SITE = "https://www.careernext.co.ke"


def dump_ld(data) -> str:
    """JSON-LD safe to embed in a <script> tag."""
    return json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")


def directory_faqs(price, minutes):
    return [
        ("What is CareerNext mentorship?",
         "CareerNext mentorship lets Kenyan KCSE students book a one-on-one call with a verified "
         "university, KMTC or TVET student or graduate already studying the course they are considering."),
        ("How much does a mentorship session cost?",
         f"A {minutes}-minute session costs KES {price}, paid by M-Pesa."),
        ("How does a mentorship session work?",
         "Pick a mentor, choose an open time slot and pay by M-Pesa. The mentor's WhatsApp number is "
         "shared with you only after payment, and the call happens on WhatsApp."),
        ("Are the mentors verified?",
         "Yes. Student mentors upload their student ID and are approved by CareerNext before they are listed."),
        ("Can I find a mentor for a specific course or university?",
         "Yes. Search the directory by course or university, or filter by year of study and rating."),
    ]


def directory_ld(*, mentors, faqs, url):
    return [
        {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "CareerNext Mentorship: Talk to a Real Student",
            "url": url,
            "description": "Book one-on-one mentorship sessions with verified students already studying "
                           "the university, KMTC or TVET course you want.",
            "isPartOf": {"@type": "WebSite", "name": "CareerNext", "url": SITE},
            "mainEntity": {
                "@type": "ItemList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": i,
                        "url": SITE + reverse_profile(m.pk),
                        "name": m.display_name,
                    }
                    for i, m in enumerate(mentors, 1)
                ],
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {"@type": "Question", "name": q,
                 "acceptedAnswer": {"@type": "Answer", "text": a}}
                for q, a in faqs
            ],
        },
        breadcrumb([("Home", SITE + "/"), ("Mentorship", url)]),
    ]


def reverse_profile(pk):
    from django.urls import reverse
    return reverse("mentorship:mentor_profile", args=[pk])


def breadcrumb(items):
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": n, "item": u}
            for i, (n, u) in enumerate(items, 1)
        ],
    }


def profile_description(mentor, minutes):
    if mentor.headline:
        return mentor.headline
    if mentor.is_expert:
        return f"Book a {minutes}-minute mentorship call with {mentor.display_name} on CareerNext for KCSE, KUCCPS and career guidance."
    bits = []
    if mentor.course:
        bits.append(mentor.course.name)
    if mentor.institution:
        bits.append(f"at {mentor.institution.name}")
    study = " ".join(bits)
    who = f"{mentor.display_name} is a {mentor.get_year_of_study_display()} student" + (f" of {study}" if study else "")
    return f"{who}. Book a {minutes}-minute mentorship call on CareerNext and get honest answers before you choose."


def profile_ld(*, mentor, url, price, minutes, rating_count):
    description = profile_description(mentor, minutes)
    person = {"@type": "Person", "name": mentor.display_name, "description": mentor.bio[:300]}
    if not mentor.is_expert and mentor.institution:
        person["alumniOf"] = {"@type": "CollegeOrUniversity", "name": mentor.institution.name}
    if mentor.is_expert and mentor.headline:
        person["jobTitle"] = mentor.headline
    service = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": f"{minutes}-minute mentorship call with {mentor.display_name}",
        "serviceType": "Career and course mentorship",
        "description": description,
        "url": url,
        "provider": person,
        "areaServed": {"@type": "Country", "name": "Kenya"},
        "offers": {
            "@type": "Offer",
            "price": str(price),
            "priceCurrency": "KES",
            "availability": "https://schema.org/InStock",
            "url": url,
        },
    }
    if mentor.show_rating and rating_count and mentor.average_rating:
        service["aggregateRating"] = {
            "@type": "AggregateRating",
            "ratingValue": str(mentor.average_rating),
            "ratingCount": rating_count,
            "bestRating": "5",
            "worstRating": "1",
        }
    return [
        service,
        breadcrumb([("Home", SITE + "/"), ("Mentorship", SITE + "/mentorship/"), (mentor.display_name, url)]),
    ]
