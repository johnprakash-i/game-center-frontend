import React from "react";

export default class ErrorBoundary extends React.Component<any, any> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError)
      return <h1 className="text-center mt-10">Something went wrong.</h1>;

    return this.props.children;
  }
}