import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/home');
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <div
        className="bg-white p-5 rounded-4 shadow"
        style={{ width: '400px' }}
      >
        <h2 className="fw-bold mb-4 text-center">
          Whiteboard Login
        </h2>

         <button
          className="btn btn-primary w-100 py-2"
          onClick={handleLogin}
        >
          Login with Keycloak
        </button>
      </div>
    </div>
  );
}

export default LoginPage;