import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa6";
import { GiWaterBolt } from "react-icons/gi";





export default function SignUp({ onSwitch }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");

  const handleContinue = () => {
    console.log("Register →", { firstName, lastName, email });
  };

  return (
    <div className="auth-card">
      <button className="nav-link" onClick={onSwitch}>Sign in</button>

      <div className="logo-wrap">
        <div className="logo-hex">
          <div className="layer" />
          <div className="layer" />
          <div className="bolt"><GiWaterBolt /></div>
        </div>
      </div>

      <h1 className="auth-title">Sign up in SpeechLab</h1>

      
      <div className="field-group">
        <div className="field-row">
          <div>
            <label className="field-label">First name</label>
            <input
              className="auth-input"
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Last name</label>
            <input
              className="auth-input"
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Email</label>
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

      <button className="btn-primary" onClick={handleContinue}>
        <span>Continue</span>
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