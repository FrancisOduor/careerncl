import { useEffect, useState } from 'react'

export default function FAQ() {
  const [items, setItems] = useState([])
  useEffect(() => { fetch('/api/v1/faqs/').then(r=>r.json()).then(d=>setItems(d.results||d)) }, [])
  return (
    <div className="container py-5" style={{maxWidth:800}}>
      <div className="text-center mb-4"><h1>FAQ</h1></div>
      <div className="accordion" id="faqAcc">
        {items.map((f,i) => (
          <div className="accordion-item" key={i}>
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`}>{f.question}</button>
            </h2>
            <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAcc">
              <div className="accordion-body">{f.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
