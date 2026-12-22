import React from 'react';

class ErrorBoundary extends React.Component { 

    constructor (props) {
        super(props);
        this.state = {
            error: false
        }
    }

  static getDerivedStateFromError() {
    return { error: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('error', error, errorInfo);
  }

    render(){return this.state.error ? <h1>Something Went Wrong...!</h1> : this.props.children};
}

export default ErrorBoundary;