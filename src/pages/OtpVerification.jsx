import { useState, useEffect, useRef } from "react";
import { Shield, ArrowLeft, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { verifyOtp } from "../api/api";
import "./OtpVerification.css";

export default function OtpVerification() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail") || "";

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => interval && clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== "" && index < 3) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const enteredOtp = otp.join("");

    try {
      await verifyOtp({ email, otp: Number(enteredOtp) });
      setIsSuccess(true);
      setMessage({ type: "success", text: "OTP verified successfully!" });

      setTimeout(() => navigate("/reset-password"), 1000);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    setTimer(30);
    setMessage({ type: "success", text: "New OTP sent to your email" });
    setOtp(["", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <div className="otp-header">
          <div className="otp-icon-container">
            <Shield className="otp-icon" />
          </div>
          <h2 className="otp-title">Verify Your Email</h2>
          <p className="otp-description">
            We've sent a 4-digit code to your email address
          </p>
        </div>

        <form onSubmit={handleSubmit} className="otp-form">
          <div className="otp-inputs-container">
            {otp.map((data, index) => (
              <div key={index} className="otp-input-wrapper">
                <input
                  ref={(el) => (inputRefs.current[index] = el)}
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength="1"
                  value={data}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="otp-input"
                  disabled={isSuccess || isLoading}
                />
                {index === otp.length - 1 && (
                  <div className="otp-input-label">Last digit</div>
                )}
              </div>
            ))}
          </div>

          {message && (
            <div className={`otp-message ${message.type}`}>{message.text}</div>
          )}

          <div className="otp-resend-container">
            <p>Didn't receive the code?</p>
            <button
              type="button"
              onClick={handleResend}
              disabled={timer > 0 || isLoading}
              className={`otp-resend-button ${timer > 0 || isLoading ? "disabled" : ""}`}
            >
              Resend OTP {timer > 0 && `in ${timer}s`}
            </button>
          </div>

          <div className="otp-button-container">
            <button
              type="submit"
              disabled={isLoading || isSuccess || otp.some((d) => d === "")}
              className={`otp-submit-button ${isLoading || isSuccess || otp.some((d) => d === "") ? "disabled" : ""
                }`}
            >
              {isSuccess ? (
                <>
                  <Check className="otp-button-icon" />
                  Verified
                </>
              ) : isLoading ? (
                "Verifying..."
              ) : (
                "Verify OTP"
              )}
            </button>
            <Link to="/" className="signup-link">
              <button type="button" className="otp-back-button">
                Back to login
                <ArrowLeft className="otp-button-icon" />
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
