"use client"

import { type ReactNode, Component, type ErrorInfo } from "react"
import { ErrorBoundary } from "@/components/error-boundary"

interface ErrorBoundaryWrapperProps {
  children: ReactNode
  componentName?: string
}

interface ErrorBoundaryWrapperState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundaryWrapper extends Component<ErrorBoundaryWrapperProps, ErrorBoundaryWrapperState> {
  constructor(props: ErrorBoundaryWrapperProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Error in ${this.props.componentName || "component"}:`, error, errorInfo)
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <ErrorBoundary
          error={this.state.error}
          reset={() => this.setState({ hasError: false, error: null })}
          componentName={this.props.componentName}
        />
      )
    }

    return this.props.children
  }
}
