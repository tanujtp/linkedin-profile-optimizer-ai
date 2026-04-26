import { useState } from 'react'
import InputForm from './components/InputForm'
import ResultCard from './components/ResultCard'
import ErrorDisplay from './components/ErrorDisplay'

function App() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleSubmit = async ({ url, instructions, resume }) => {
    setLoading(true)
    setError(null)
    setResult(null)

    const formData = new FormData()
    formData.append('linkedin_url', url)
    if (instructions) formData.append('instructions', instructions)
    if (resume) formData.append('resume', resume)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to generate profile')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      if (err.message === 'profile_inaccessible') {
        setError('LinkedIn blocked the request or the profile is private. Please ensure the profile is public.')
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header>
        <h1>LinkedIn Profile Optimizer</h1>
        <p>AI-powered rewrite for maximum recruiter visibility</p>
      </header>

      <InputForm onSubmit={handleSubmit} loading={loading} />
      <ErrorDisplay error={error} />

      {result && (
        <div className="results-container">
          {result.meta?.warnings?.length > 0 && (
            <div className="warning-box">
              <strong>Warnings:</strong>
              <ul>
                {result.meta.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          )}

          <ResultCard title="Headline" content={result.headline} />
          
          <ResultCard title="About" content={result.about} />
          
          <ResultCard title="Experience">
            {result.experiences.map((exp, i) => (
              <div key={i} style={{ marginBottom: '1.5rem' }}>
                <h4>{exp.title} at {exp.company}</h4>
                <div className="result-text" style={{ marginTop: '0.5rem' }}>
                  <button 
                    className="copy-btn"
                    onClick={(e) => {
                      navigator.clipboard.writeText(exp.rewritten_bullets.join('\n'));
                      e.target.innerText = 'Copied!';
                      e.target.classList.add('copied');
                      setTimeout(() => {
                        e.target.innerText = 'Copy';
                        e.target.classList.remove('copied');
                      }, 2000);
                    }}
                  >
                    Copy Bullets
                  </button>
                  <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
                    {exp.rewritten_bullets.map((bullet, j) => (
                      <li key={j} style={{ marginBottom: '0.5rem' }}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </ResultCard>

          <ResultCard title="Keyword Coverage">
            <div style={{ marginBottom: '1rem' }}>
              <strong>Added Keywords:</strong><br />
              {result.keyword_coverage.added.map((kw, i) => <span key={i} className="tag added">{kw}</span>)}
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <strong>Missing Keywords (Consider Adding):</strong><br />
              {result.keyword_coverage.missing.map((kw, i) => <span key={i} className="tag missing">{kw}</span>)}
            </div>
            <div>
              <strong>Present Keywords:</strong><br />
              {result.keyword_coverage.present.map((kw, i) => <span key={i} className="tag">{kw}</span>)}
            </div>
          </ResultCard>

          <ResultCard title="Skills to Add" content={result.skills_to_add.join(', ')} />
        </div>
      )}
    </div>
  )
}

export default App
