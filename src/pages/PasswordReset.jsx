import { useState } from "react";
import { Lock, ArrowLeft, Check } from "lucide-react";
import "./PasswordReset.css";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../api/api";

export default function PasswordReset() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    if (!email) {
      setMessage({ type: "error", text: "Email not found. Please restart the reset process." });
      setIsLoading(false);
      return;
    }

    try {
      const data = await resetPassword(email, password, confirmPassword);
      setIsLoading(false);

      if (data.message?.toLowerCase().includes("success")) {
        setIsSuccess(true);
        setMessage({ type: "success", text: data.message });
        localStorage.removeItem("resetEmail");
        setTimeout(() => navigate("/"), 1500);
      } else {
        setMessage({ type: "error", text: data.message || "Password reset failed." });
      }
    } catch (err) {
      setIsLoading(false);
      setMessage({ type: "error", text: "Something went wrong. Please try again." });
    }
  };

  return (
    <div className="reset-container">
      <div className="reset-card">
        <div className="reset-header">
          <div className="reset-icon-container">
            <Lock className="reset-icon" />
          </div>
          <h2 className="reset-title">Reset Your Password</h2>
          <p className="reset-description">Please enter your new password below</p>
        </div>

        <form onSubmit={handleSubmit} className="reset-form">
          <div className="reset-input-group">
            <label htmlFor="password" className="reset-label">New Password</label>
            <div className="reset-input-wrapper">
              <Lock className="reset-input-icon" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="reset-input"
                placeholder="Enter new password"
                disabled={isSuccess || isLoading}
              />
            </div>
          </div>

          <div className="reset-input-group">
            <label htmlFor="confirmPassword" className="reset-label">Confirm Password</label>
            <div className="reset-input-wrapper">
              <Lock className="reset-input-icon" />
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="reset-input"
                placeholder="Confirm new password"
                disabled={isSuccess || isLoading}
              />
            </div>
          </div>

          {message && (
            <div className={`reset-message ${message.type}`}>{message.text}</div>
          )}

          <div className="reset-button-container">
            <button
              type="submit"
              disabled={isLoading || isSuccess}
              className={`reset-submit-button ${isLoading || isSuccess ? "disabled" : ""}`}
            >
              {isSuccess ? (
                <>
                  <Check className="reset-button-icon" />
                  Password Reset
                </>
              ) : isLoading ? (
                "Resetting..."
              ) : (
                "Reset Password"
              )}
            </button>

            <button
              type="button"
              onClick={() => window.history.back()}
              className="reset-back-button"
            >
              <ArrowLeft className="reset-button-icon" />
              Back to login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
