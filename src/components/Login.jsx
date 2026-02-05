import "../styles/auth.css";
import logo from "../assets/logo.png";

export default function Login({ onForgot }) {
  return (
    <div className="auth-container">
      <img src={logo} className="logo" alt="Powaha Logo" />

      <h2 className="title">Admin login</h2>

      <input className="input" type="text" placeholder="Username" />
      <input className="input" type="password" placeholder="Password" />

      <div className="forgot" onClick={onForgot}>
        Forgot Password?
      </div>

      <button className="button">Login</button>
    </div>
  );
}
