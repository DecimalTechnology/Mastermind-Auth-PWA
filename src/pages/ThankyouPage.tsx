import "../App.css";

export default function ThankYouPage() {
    return (
        <div className="registration-page">
            <div className="registration-container">
                <div className="registration-header">
                    <img src="/logo.png" alt="Logo" className="logo" />
                    <h1>🎉 Registration Successful!</h1>
                    <p>
                        Thank you for registering with <strong>Master Mind</strong>.
                    </p>
                </div>

                <div style={{ textAlign: "center", padding: "1rem" }}>
                    <p>✅ Your details have been submitted for admin verification.</p>
                    <p>📩 Once approved, a password will be sent to your registered email.</p>
                    <p>🔐 You can reset your password anytime after logging in.</p>
                </div>
            </div>
        </div>
    );
}
