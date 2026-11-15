# Week 4 : React Frontend Runtime State Hardening & Error Boundary

# Error Boundary and State Hardening

## Error:

Application crashed with a blank screen upon backend 401 Unauthorized or network timeout:

> Uncaught ReferenceError: apiError is not defined
> at Dashboard.jsx:84:15

## Relevant Context

Components attempted to render conditional alert banners based on error variables that were not initialized in component state:

``` jsx
// Problematic JSX
{apiError && <div className="alert-box">{apiError}</div>}
```

## Key Observation

Accessing undeclared variables in React JSX triggers an unhandled JavaScript reference error, causing React to unmount the entire component tree and render an empty white screen.

## Solution

Initialized explicit component state, configured an Axios response interceptor, and wrapped the application root in an `ErrorBoundary`:

``` jsx
// Explicit state initialization & boundary fallback
const [apiError, setApiError] = useState(null);

class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-50 text-red-700 rounded-lg">
          An unexpected error occurred. Please refresh or contact your teacher.
        </div>
      );
    }
    return this.props.children;
  }
}
```

**Because**

Error boundaries catch JavaScript runtime exceptions anywhere in the child component tree, preventing crashes from cascading into a blank screen and providing users with clear recovery options.
