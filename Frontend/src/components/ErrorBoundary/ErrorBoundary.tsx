import {
  Component
} from 'react';

import type {
  ReactNode
} from 'react';;

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary
  extends Component<
    Props,
    State
  > {

  constructor(props: Props) {

    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {

    return {
      hasError: true
    };
  }

  render() {

    if (
      this.state.hasError
    ) {

      return (
        <div
          className="
            vh-100
            d-flex
            justify-content-center
            align-items-center
            flex-column
          "
        >

          <h2>
            Something went wrong
          </h2>

          <button
            className="
              btn
              btn-primary
              mt-3
            "
            onClick={() =>
              window.location.reload()
            }
          >
            Reload
          </button>

        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;