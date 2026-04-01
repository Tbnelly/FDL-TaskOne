
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { GiWaterBolt } from "react-icons/gi";


export default function SignIn({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [showPass, setShowPass] = useState(false);

  
  const handleLogin = () => {
    console.log("Login attempt →", { email, password });
  };

  return (
    
    <div className="auth-card">
      
      <button className="nav-link" onClick={onSwitch}>Sign up</button>

     
      <div className="logo-wrap">
        <div className="logo-hex">
          <div className="layer" />
          <div className="layer" />
          <div className="bolt"><GiWaterBolt /></div>
        </div>
      </div>

      <h1 className="auth-title">Sign In SpeechLab</h1>

      
      <div className="field-group">
        <label className="field-label">Email address</label>
        <div className="input-wrap">
          <input
            className="auth-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Password</label>
        <div className="input-wrap">
          <input
            className="auth-input"
            
            type={showPass ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ paddingRight: "44px" }}
          />
          <button
            className="eye-btn"
            onClick={() => setShowPass(p => !p)}
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <a href="#" className="forgot-link">Forgot Password?</a>
      </div>

      
      <button className="btn-primary" onClick={handleLogin}>
        <span>Login</span>
      </button>

      <div className="divider">or continue with</div>
      <div className="oauth-row">
        <button className="btn-oauth">
          <FaApple /> Apple
        </button>
        <button className="btn-oauth">
          <FcGoogle /> Google
        </button>
      </div>
    </div>
  );
}