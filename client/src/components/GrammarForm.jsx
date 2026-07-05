import { useState, useRef, useEffect } from 'react'

const MAX_LENGTH = 500

function GrammarForm({ loading = false, onSubmit }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  const handleChange = (event) => {
    setText(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || loading) return
    onSubmit?.(trimmed)
  }

  return (
    <form className="grammar-form" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        className="grammar-form__textarea"
        placeholder="Type your English sentence here..."
        value={text}
        onChange={handleChange}
        disabled={loading}
        maxLength={MAX_LENGTH}
        aria-label="English sentence to check"
        rows={5}
      />

      <div className="grammar-form__count" aria-hidden="true">
        {text.length}/{MAX_LENGTH}
      </div>

      <button
        type="submit"
        className="grammar-form__button"
        disabled={loading || !text.trim()}
      >
        {loading ? 'Checking...' : 'Check Grammar'}
      </button>
    </form>
  )
}

export default GrammarForm
