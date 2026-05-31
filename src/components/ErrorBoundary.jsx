import { Component } from "react";
import Container from "./Container";
import Button from "./Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-background px-4 py-16 text-brand-text">
          <Container>
            <div className="mx-auto max-w-2xl rounded-[2rem] border border-brand-border bg-white/70 p-8 text-center shadow-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                Something went wrong
              </p>
              <h1 className="mt-4 font-serif text-5xl italic text-brand-text">
                Please refresh the page
              </h1>
              <p className="mt-4 text-base leading-8 text-brand-text/70">
                The premium Devotech Solutions experience could not render this
                view.
              </p>
              <div className="mt-8 flex justify-center">
                <Button to="/">Back to Home</Button>
              </div>
            </div>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
