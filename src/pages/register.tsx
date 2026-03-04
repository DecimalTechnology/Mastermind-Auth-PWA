import { useEffect, useState } from "react";
import "../App.css";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const baseUrl = axios.create({ baseURL: "https://app.oxygenmastermind.com" });

export default function RegistrationPage() {
    const [formData, setFormData] = useState({ name: "", email: "", phonenumber: "" });
    const [nations, setNations] = useState([]);
    const [selectedNation, setSelectedNation] = useState("");
    const [regions, setRegions] = useState([]);
    const [selectedRegion, setSelectedRegion] = useState("");
    const [locals, setLocals] = useState([]);
    const [selectedLocals, setSelectedLocals] = useState("");
    const [chapters, setChapters] = useState([]);
    const [selectedChapter, setSelectedChapter] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                setFormData({ ...formData, email: localStorage?.getItem("email") || "" });
                const res = await baseUrl.get("/v1/auth/nations");
                setNations(res?.data?.data);
            } catch (error: any) {
                toast.error(error?.message as string);
            }
        })();
    }, []);

    useEffect(() => {
        if (!selectedNation) return;
        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/regions?nationId=${selectedNation}`);
                setRegions(res?.data?.data);
            } catch (error: any) {
                toast.error(error?.message as string);
            }
        })();
    }, [selectedNation]);

    useEffect(() => {
        if (!selectedRegion) return;
        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/locals?regionId=${selectedRegion}`);
                setLocals(res?.data?.data);
            } catch (error: any) {
                toast.error(error?.message as string);
            }
        })();
    }, [selectedRegion]);

    useEffect(() => {
        if (!selectedLocals) return;
        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/chapters?localId=${selectedLocals}`);
                setChapters(res?.data?.data);
            } catch (error: any) {
                toast.error(error?.message as string);
            }
        })();
    }, [selectedLocals]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async () => {
        try {
            if (!formData?.email) toast.error("Email is required");
            if (!formData?.phonenumber) toast.error("Phonenumber  is required");
            if (!formData?.name) toast.error("Name is required");
            if (!selectedChapter) toast.error("Please select chapter ");

            const res = await axios.post("https://app.oxygenmastermind.com/v1/auth/register", { ...formData, chapter: selectedChapter });
            toast.success(`🎉 User verification succeeded!

Your registration has been approved by the Master Mind admin team.

🔐 A temporary password has been sent to your registered email address.

You can now log in using that password.

✨ For your security, you can reset your password anytime after logging in.`);
            navigate("/thankyou");
        } catch (error: any) {
            toast.error(error?.response?.data.message);
        }
    };

    return (
        <div className="registration-page">
            <div className="registration-container">
                <div className="registration-header">
                    <img src="/logo.png" alt="Logo" className="logo" />
                    <h1>Join Us</h1>
                    <p>Be part of our vibrant community today!</p>
                </div>

                <form className="registration-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="text" name="name" placeholder="Full Name" onChange={handleInput} />
                    <input type="email" value={formData?.email} name="email" placeholder="Email Address" onChange={handleInput} />
                    <input type="tel" name="phonenumber" placeholder="Phone Number" onChange={handleInput} />

                    <select onChange={(e) => setSelectedNation(e.target.value)}>
                        <option value="">Select Nation</option>
                        {nations.map((obj: any) => (
                            <option key={obj._id} value={obj._id}>
                                {obj.name}
                            </option>
                        ))}
                    </select>

                    {selectedNation && (
                        <select onChange={(e) => setSelectedRegion(e.target.value)}>
                            <option value="">Select Region</option>
                            {regions.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    {selectedRegion && (
                        <select onChange={(e) => setSelectedLocals(e.target.value)}>
                            <option value="">Select Local</option>
                            {locals.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    {selectedLocals && (
                        <select onChange={(e) => setSelectedChapter(e.target.value)}>
                            <option value="">Select Chapter</option>
                            {chapters.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    <button type="button" className="register-btn" onClick={handleSubmit}>
                        Register Now
                    </button>
                </form>

                <div className="login-link">
                    Already have an account? <a href="/login">Login</a>
                </div>
            </div>
        </div>
    );
}
