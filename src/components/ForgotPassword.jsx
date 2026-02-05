import "../styles/auth.css";
import logo from "../assets/logo.png";

export default function ForgotPassword({ onBack }) {
  return (
    <div className="auth-container">
      <img src={logo} className="logo" alt="Powaha Logo" />

      <h2 className="title">Forgot Password</h2>

      <input
        className="input"
        type="email"
        placeholder="Enter your email"
      />

      <button className="button">Send Reset Link</button>

      <div className="back" onClick={onBack}>
        ← Back to Login
      </div>
    </div>
  );
}
