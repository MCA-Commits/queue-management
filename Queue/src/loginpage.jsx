import { useState } from 'react'
import './App.css'

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="login-page">
      <aside className="brand-panel">
        <a className="brand" href="/" aria-label="Queueless home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>queueless</span>
        </a>

        <div className="brand-message">
          <p className="eyebrow">LESS WAITING. MORE LIVING.</p>
          <h1>Your time is too valuable for lines.</h1>
          <p className="brand-description">
            Keep every queue moving and give your customers a better way to
            wait.
          </p>
        </div>

        <div className="queue-preview" aria-label="Queue status preview">
          <div className="preview-heading">
            <div>
              <span className="live-dot" />
              <span>Live queue</span>
            </div>
            <span className="preview-count">Today</span>
          </div>
          <div className="queue-number">
            <span>Currently waiting</span>
            <strong>08<span> people</span></strong>
          </div>
          <div className="queue-progress" aria-hidden="true">
            <span />
          </div>
          <div className="preview-footer">
            <span>Average wait</span>
            <strong>~ 6 min</strong>
          </div>
        </div>

        <p className="brand-footer">A calmer queue starts here.</p>
      </aside>

      <section className="form-panel" aria-labelledby="welcome-heading">
        <div className="mobile-brand">
          <a className="brand" href="/" aria-label="Queueless home">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>queueless</span>
          </a>
        </div>

        <div className="login-content">
          <p className="form-eyebrow">WELCOME BACK</p>
          <h2 id="welcome-heading">Sign in to your account</h2>
          <p className="form-description">
            Manage your queues, all in one place.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Work email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
              onChange={() => setSubmitted(false)}
            />

            <div className="password-label-row">
              <label htmlFor="password">Password</label>
              <span className="help-text">
                Forgot password? Contact your administrator.
              </span>
            </div>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                onChange={() => setSubmitted(false)}
              />
              <button
                className="password-toggle"
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <label className="remember-option">
              <input type="checkbox" name="remember" />
              <span>Keep me signed in</span>
            </label>

            <button className="submit-button" type="submit">
              Sign in
              <span aria-hidden="true">→</span>
            </button>

            {submitted && (
              <p className="form-notice" role="status">
                This demo form is ready to connect to your authentication
                service.
              </p>
            )}
          </form>

          <p className="signup-prompt">
            New to Queueless? Ask your queue administrator for an account.
          </p>
        </div>

        <footer className="form-footer">
          <span>© {new Date().getFullYear()} Queueless</span>
          <span>Making waiting work better.</span>
        </footer>
      </section>
    </main>
  )
}

export default LoginPage
