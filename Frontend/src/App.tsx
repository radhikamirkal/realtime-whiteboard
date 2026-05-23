import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import HomePage
  from './pages/HomePage';

import WhiteboardPage
  from './pages/WhiteboardPage';

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/board/:roomId"
          element={
            <WhiteboardPage />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;