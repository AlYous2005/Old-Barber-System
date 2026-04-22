// src/components/ErrorBoundary.jsx
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('UI crashed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f9fafb',
          padding: '24px',
        }}>
          <div style={{
            maxWidth: '700px',
            width: '100%',
            background: '#fff',
            border: '1px solid #fecaca',
            borderRadius: '18px',
            padding: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          }}>
            <h2 style={{ marginTop: 0, color: '#991b1b' }}>
              Something went wrong in the Frontend
            </h2>
            <p style={{ color: '#374151' }}>
              A rendering error happened. Check the message below and the browser console.
            </p>
            <pre style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              background: '#fef2f2',
              color: '#7f1d1d',
              padding: '14px',
              borderRadius: '12px',
              overflowX: 'auto',
            }}>
              {this.state.error?.message || 'Unknown render error'}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;