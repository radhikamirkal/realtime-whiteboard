import React
  from 'react';

import ReactDOM
  from 'react-dom/client';

import App
  from './App';

import 'bootstrap/dist/css/bootstrap.min.css';

import './styles/global.css';

import {
  WhiteboardProvider
} from './context/WhiteboardProvider';

import AuthProvider
  from './auth/AuthProvider';

import {
  ToastContainer
} from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

import ErrorBoundary
  from './components/ErrorBoundary/ErrorBoundary';

ReactDOM
  .createRoot(
    document.getElementById('root')!
  )
  .render(
    <React.StrictMode>
      <ErrorBoundary>

      <AuthProvider>

        <WhiteboardProvider>

          <App />
          <ToastContainer/>

        </WhiteboardProvider>

      </AuthProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );