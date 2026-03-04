import { useState, useEffect } from "react";
import "../App.css";
import toast from "react-hot-toast";
import axios from "axios";
import validator from "validator";
import { useNavigate } from "react-router-dom";



export default function EnterEmailPage() {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate()

  const sendOtp = async () => {
    try {
      if (!email) throw new Error("Please enter your email");
      if (!validator.isEmail(email)) throw new Error("Invalid email format");

      setIsSending(true);
    const res  =   await axios.post("https://app.oxygenmastermind.com/v1/auth/send-otp", { email });
    if(res?.data?.success) {
        localStorage.setItem("email",email)
        navigate("/verify-otp")
    }
      toast.success("If the email is valid, an OTP has been sent.");
   
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error?.message || "Something went wrong");
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = async () => {
    await sendOtp();
  };



  return (
    <div className="registration-page">
      <div className="registration-container">
        <div className="registration-header">
          <img src="/logo.png" alt="Logo" className="logo" />
          <h1>Email Verification</h1>
          <p>Enter your email to receive an OTP</p>
        </div>

        <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="button" className="register-btn" onClick={handleSubmit} disabled={isSending}>
            {isSending ? "Sending..." : "Send OTP"}
          </button>

       
        </form>
      </div>
    </div>
  );
}
