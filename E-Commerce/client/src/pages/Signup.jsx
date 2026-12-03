import {useNavigate, Link} from "react-router-dom";

function Signup({ onSignupComplete }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignupComplete();
    navigate('/login');
  }

  return (
    <div className="col-md-4 mx-auto">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Full Name"
          required
        />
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
        <button type="submit" className="btn btn-primary w-100 mb-2">
          Signup
        </button>
      </form>
      <Link to="/login">Already signed up? Go to Login</Link>
    </div>
  )

}

export default Signup;