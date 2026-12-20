import { Component } from 'react'

/**
 * Guards routes and scenes against runtime render errors so the rest of the
 * app shell remains usable with a clean recovery action.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  handleReset = () => {
    this.setState({ error: null })
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[40vh] items-center justify-center px-6 py-24">
          <div className="max-w-md text-center">
            <p className="kicker">Something went wrong</p>
            <p className="mt-3 text-sm text-muted">
              A section failed to render. You can retry loading it below.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-5 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent"
            >
              Retry
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
