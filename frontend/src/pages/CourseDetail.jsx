import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function CourseDetail() {
  const { slug } = useParams()
  const [course, setCourse] = useState(null)
  useEffect(() => { fetch(`/api/v1/courses/${slug}/`).then(r=>r.json()).then(setCourse) }, [slug])
  if (!course) return <div className="container py-5 text-center">Loading...</div>
  return (
    <div className="container py-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/courses">Courses</a></li>
          <li className="breadcrumb-item active">{course.name}</li>
        </ol>
      </nav>
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="mb-2">{course.name}</h1>
          <p className="text-muted mb-3">{course.institution} · {course.type}</p>
          <p>{course.description}</p>
          {course.requirements && <div className="alert alert-info mt-3"><strong>Requirements:</strong> {course.requirements}</div>}
          {course.cutoff && <div className="alert alert-secondary mt-2"><strong>Cutoff:</strong> {course.cutoff}</div>}
        </div>
      </div>
    </div>
  )
}
