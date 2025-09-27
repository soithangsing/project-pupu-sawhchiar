import {Component} from 'react';
import { Link } from '@tanstack/react-router';

class ErrorBoundary extends Component {
 state= {hasError: false}
 static getDerivedStateFromError() {
    return { hasError: true }
 } 

 componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error", error, info);
 }

 render() {
    if (this.state.hasError) {
        return (
            <div className="error-boundary">
                <h2>Something went wrong.</h2>
                <p>Something went wrong.<Link to="/">Go back to the homepage</Link>{" "}</p>
            </div>
    )
    }

    return this.props.children;
    
 }

}




export default ErrorBoundary;