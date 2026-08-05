import { useState, useEffect, useRef } from "react";
import "../App.css";
import toast from "react-hot-toast";
import { BaseUrl } from "../api/baseUrl";
import { useNavigate } from "react-router-dom";

export default function EnterOtpPage() {
    
    const OTP_LENGTH = 6;
    const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
    const [isVerifying, setIsVerifying] = useState(false);
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const inputRefs = useRef<HTMLInputElement[]>([]);

    useEffect(() => {
        const savedEmail = localStorage.getItem("email");
        if (savedEmail) {
            setEmail(savedEmail);
        } else {
            toast.error("Email not found. Please restart the process.");
            navigate("/");
        }
    }, [navigate]);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return; // Allow only numbers

        const updatedOtp = [...otp];
        updatedOtp[index] = value.slice(-1); // Only take last digit
        setOtp(updatedOtp);

        if (value && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData.getData("text").trim();
        if (!/^\d+$/.test(pasted)) return;

        const digits = pasted.slice(0, OTP_LENGTH).split("");
        const updatedOtp = Array(OTP_LENGTH).fill("");
        digits.forEach((d, i) => updatedOtp[i] = d);
        setOtp(updatedOtp);

        const nextIndex = Math.min(digits.length, OTP_LENGTH - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleVerifyOtp = async () => {
        const finalOtp = otp.join("");

        try {
            if (finalOtp.length !== OTP_LENGTH) throw new Error("Please enter the complete OTP");
            if (!email) throw new Error("Email missing. Please go back and enter your email.");

            setIsVerifying(true);

            const res = await BaseUrl.post("/v1/auth/verify-otp", {
                email,
                otp: finalOtp,
            });

            if (res?.data?.success) {
                toast.success("OTP verified successfully!");
                sessionStorage.setItem("emailVerified", "true");
                navigate("/register");
            }
        } catch (error: any) {
            toast.error(error?.response?.data?.message || error?.message || "OTP verification failed");
        } finally {
            setIsVerifying(false);
        }
    };

    return (
        <div className="registration-page">
            <div className="registration-container">
                <div className="registration-header">
                    <img src="/logo.png" alt="Logo" className="logo" />
                    <h1>Verify OTP</h1>
                    <p>Enter the OTP sent to <strong>{email}</strong></p>
                </div>

                <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="otp-box-container">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el!)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className="otp-box"
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        className="register-btn"
                        onClick={handleVerifyOtp}
                        disabled={isVerifying}
                    >
                        {isVerifying ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>
            </div>
        </div>
    );
}
