function ResultCard({ result }) {
  if (!result) return null

  const { original, corrected, explanation, grammarScore = 0 } = result
  const score = Math.max(0, Math.min(100, Number(grammarScore) || 0))

  return (
    <section className="result-card" aria-label="Grammar check result">
      <h2 className="result-card__title">Result</h2>

      <div className="result-card__row">
        <span className="result-card__label">Original</span>
        <p className="result-card__text result-card__text--original">{original}</p>
      </div>

      <div className="result-card__row">
        <span className="result-card__label">Corrected</span>
        <p className="result-card__text result-card__text--corrected">{corrected}</p>
      </div>

      <div className="result-card__row">
        <span className="result-card__label">Explanation</span>
        <p className="result-card__text">{explanation}</p>
      </div>

      <div className="result-card__score">
        <div className="result-card__score-head">
          <span className="result-card__label">Grammar Score</span>
          <span className="result-card__score-value">{score}%</span>
        </div>

        <div
          className="result-card__bar"
          role="progressbar"
          aria-label="Grammar score"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score}
        >
          <span
            className="result-card__bar-fill"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </section>
  )
}

export default ResultCard
