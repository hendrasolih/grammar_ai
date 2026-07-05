function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true"></span>
      <span className="loading__text">Checking...</span>
    </div>
  )
}

export default Loading
