import { useState, useRef, useEffect } from 'react'
import api from '../api/client'
import { LoadingSpinner, InlineSpinner } from './LoadingSpinner'

export default function AIChat({ pathway, grades, clusterPoints, onClose }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hello! I'm CareerNext AI. I can help you understand your course matches for ${pathway?.charAt(0).toUpperCase() + pathway?.slice(1) || 'your pathway'}. What would you like to know?` }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const context = {
        pathway,
        grades,
        clusterPoints,
        message: currentInput
      }

      const response = await api.post('/api/v1/career/ai-chat/', context)
      const aiContent = response.data?.response || response.data?.message || "I'm sorry, I couldn't process that request."
      setMessages(prev => [...prev, { role: 'assistant', content: aiContent }])
    } catch (err) {
      setError('Failed to get response. Please try again.')
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting. Please try again in a moment." }])
    } finally {
      setLoading(false)
    }
  }

  const quickQuestions = [
    "Which courses have the best job prospects?",
    "What's the difference between diploma and degree?",
    "Can I upgrade from diploma to degree later?",
    "Which institutions have the best facilities?",
    "What are the career paths for this course?"
  ]

  return (
    <div className="card ai-chat-card h-100 d-flex flex-column" style={{maxHeight: '600px', minHeight: '500px'}}>
      {onClose && (
        <div className="card-header bg-transparent border-0 d-flex justify-content-end p-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose} aria-label="Close chat">
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}

      <div className="card-header bg-light border-0 pb-0">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{width: 36, height: 36}}>
            <i className="fas fa-robot text-white"></i>
          </div>
          <div>
            <div className="fw-semibold small">CareerNext AI</div>
            <div className="text-success small"><i className="fas fa-circle me-1" style={{fontSize: 6}}></i>Online</div>
          </div>
        </div>
      </div>

      <div className="card-body flex-grow-1 overflow-auto p-3" style={{maxHeight: 'calc(100% - 200px)'}}>
        {messages.map((msg, i) => (
          <div key={i} className={`d-flex mb-3 ${msg.role === 'user' ? 'justify-content-end' : ''}`}>
            <div
              className={`p-3 rounded-3 max-w-75 ${msg.role === 'user' ? 'bg-primary text-white rounded-end-0' : 'bg-light rounded-start-0'}`}
              style={{maxWidth: '80%'}}
            >
              {msg.role === 'assistant' && (
                <div className="d-flex align-items-start gap-2">
                  <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{width: 24, height: 24}}>
                    <i className="fas fa-robot text-white" style={{fontSize: 10}}></i>
                  </div>
                  <div className="small" style={{whiteSpace: 'pre-wrap'}}>{msg.content}</div>
                </div>
              )}
              {msg.role === 'user' && (
                <div className="small" style={{whiteSpace: 'pre-wrap'}}>{msg.content}</div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="d-flex mb-3">
            <div className="p-3 bg-light rounded-3 rounded-start-0 d-flex align-items-center gap-2" style={{maxWidth: '80%'}}>
              <InlineSpinner size="sm" />
              <span className="text-muted small">CareerNext AI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="card-footer bg-transparent border-0 pt-0">
        <div className="d-flex flex-wrap gap-1 mb-2" style={{fontSize: '0.7rem'}}>
          {quickQuestions.map((q, i) => (
            <button
              key={i}
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setInput(q)}
              disabled={loading}
            >
              {q}
            </button>
          ))}
        </div>

        <form onSubmit={sendMessage} className="d-flex gap-2">
          <input
            ref={inputRef}
            type="text"
            className="form-control form-control-sm flex-grow-1"
            placeholder="Ask about courses, careers, institutions..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            aria-label="Chat input"
          />
          <button
            type="submit"
            className="btn btn-primary btn-sm"
            disabled={loading || !input.trim()}
          >
            {loading ? <InlineSpinner size="sm" /> : <i className="fas fa-paper-plane"></i>}
          </button>
        </form>

        {error && (
          <div className="alert alert-danger alert-sm py-1 mt-2 mb-0 small">
            {error}
          </div>
        )}

        <p className="text-muted small text-center mt-2 mb-0">
          <i className="fas fa-shield-alt me-1"></i>Your data stays private. AI responses are for guidance only.
        </p>
      </div>
    </div>
  )
}