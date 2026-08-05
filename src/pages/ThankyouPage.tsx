import "../App.css";
import { useNavigate } from "react-router-dom";

export default function ThankYouPage() {
    const navigate = useNavigate();

    return (
        <div className="registration-page">
            <div className="registration-container">
                <div className="registration-header">
                    <img src="/logo.png" alt="Logo" className="logo" />
                    <h1> Registration Successful!</h1>
                    <p>
                        Thank you for registering with <strong>Oxygen Mastermind</strong>.
                    </p>
                </div>

                <div style={{ textAlign: "center", padding: "1rem" }}>
                    <p>✅ Your details have been submitted for admin verification.</p>
                    <p>📩 Once approved, a password will be sent to your registered email.</p>
                    <p>🔐 You can reset your password anytime after logging in.</p>

                    <button
                        onClick={() => navigate("/")}
                        style={{
                            marginTop: "20px",
                            padding: "10px 20px",
                            backgroundColor: "#91308D",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "16px"
                        }}
                    >
                        Register Again
                    </button>
                </div>
            </div>
        </div>
    );
}