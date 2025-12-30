import React, { Component } from 'react';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-santa-cream flex items-center justify-center p-4">
                    <div className="bg-white p-8 rounded-lg shadow-xl border-t-8 border-santa-red text-center max-w-md">
                        <h2 className="text-3xl font-christmas text-santa-red mb-4">Oh Deer! Something went wrong.</h2>
                        <p className="text-gray-600 mb-6">Even Santa's sleigh needs a tune-up sometimes. Please refresh the page or try again later.</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-santa-green text-white px-6 py-2 rounded-full font-bold hover:bg-green-800 transition-colors"
                        >
                            Reload Application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
