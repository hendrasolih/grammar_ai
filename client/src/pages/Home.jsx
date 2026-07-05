import { useState, useRef, useEffect } from 'react'
import Navbar from '../components/Navbar'
import GrammarForm from '../components/GrammarForm'
import ResultCard from '../components/ResultCard'
import Loading from '../components/Loading'
import { checkGrammar } from '../services/api'
import '../styles/home.css'

const ERROR_MESSAGE = 'Unable to check grammar. Please try again.'

function Home() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const resultRef = useRef(null)

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [result])

  const handleSubmit = async (sentence) => {
    if (loading) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const data = await checkGrammar(sentence)
      setResult(data)
    } catch (err) {
      setError(err?.response?.data?.message || ERROR_MESSAGE)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <Navbar />

      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <h1 className="hero__title">Grammar Correction Chatbot</h1>
          <p className="hero__subtitle">
            Improve your English grammar instantly using AI.
          </p>
        </section>

        {/* Grammar Form */}
        <GrammarForm loading={loading} onSubmit={handleSubmit} />

        {/* Loading Indicator */}
        {loading && <Loading />}

        {/* Error Message */}
        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {/* Result Card */}
        {result && (
          <div ref={resultRef} className="result-anchor">
            <ResultCard result={result} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Grammar AI &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default Home
