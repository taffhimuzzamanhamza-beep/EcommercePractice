import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="col-md-4 mx-auto">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          required
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          required
        />
        <button type="submit" className="btn btn-success w-100 mb-2">
          Login
        </button>
      </form>
      <Link to="/signup">Back to Signup</Link>
    </div>
  );
}

export default Login;