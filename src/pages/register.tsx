import { useEffect, useState } from "react";
import "../App.css";
import toast from "react-hot-toast";
import { BaseUrl } from "../api/baseUrl";
import { useNavigate } from "react-router-dom";

const baseUrl = BaseUrl;

export default function RegistrationPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phonenumber: "+971",
    });

    const [nations, setNations] = useState<any[]>([]);
    const [regions, setRegions] = useState<any[]>([]);
    const [locals, setLocals] = useState<any[]>([]);
    const [chapters, setChapters] = useState<any[]>([]);

    const [selectedNation, setSelectedNation] = useState("");
    const [selectedRegion, setSelectedRegion] = useState("");
    const [selectedLocals, setSelectedLocals] = useState("");
    const [selectedChapter, setSelectedChapter] = useState("");
    const [isRegistering, setIsRegistering] = useState(false);
    const navigate = useNavigate();

    // Load Nations
    useEffect(() => {
        const isVerified = sessionStorage.getItem("emailVerified");
        const email = localStorage.getItem("email");
        if (!isVerified || !email) {
            toast.error("Please verify your email first.");
            navigate("/");
            return;
        }

        (async () => {
            try {
                setFormData((prev) => ({
                    ...prev,
                    email: email,
                }));

                const res = await baseUrl.get("/v1/auth/nations");
                setNations(res?.data?.data || []);
            } catch (error: any) {
                toast.error(error?.message);
            }
        })();
    }, [navigate]);

    // Load Regions
    useEffect(() => {
        if (!selectedNation) return;

        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/regions?nationId=${selectedNation}`);
                setRegions(res?.data?.data || []);
            } catch (error: any) {
                toast.error(error?.message);
            }
        })();
    }, [selectedNation]);

    // Load Locals
    useEffect(() => {
        if (!selectedRegion) return;

        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/locals?regionId=${selectedRegion}`);
                setLocals(res?.data?.data || []);
            } catch (error: any) {
                toast.error(error?.message);
            }
        })();
    }, [selectedRegion]);

    // Load Chapters
    useEffect(() => {
        if (!selectedLocals) return;

        (async () => {
            try {
                const res = await baseUrl.get(`/v1/auth/chapters?localId=${selectedLocals}`);
                setChapters(res?.data?.data || []);
            } catch (error: any) {
                toast.error(error?.message);
            }
        })();
    }, [selectedLocals]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async () => {
        if (isRegistering) return;
        try {
            let error = false;

            if (!formData.email) {
                toast.error("Email is required");
                error = true;
            }

            if (!formData.phonenumber) {
                toast.error("Phone number is required");
                error = true;
            }

            if (!formData.name) {
                toast.error("Name is required");
                error = true;
            }

            

            if (!selectedNation) {
                toast.error("Please select Nation");
                error = true; return
            }
            if (!selectedRegion) {
                toast.error("Please select Region");
                error = true; return 
            }
            if (!selectedLocals) {
                toast.error("Please select Local");
                error = true; return 
            }
            if (!selectedChapter) {
                toast.error("Please select Chapter");
                error = true; return 
            }

            if (error) return;

            setIsRegistering(true);
            await BaseUrl.post("/v1/auth/register", { ...formData, chapter: selectedChapter });

            sessionStorage.removeItem("emailVerified");
            localStorage.removeItem("email");

            toast.success("🎉 User verification succeeded!");
            navigate("/thankyou");
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        } finally {
            setIsRegistering(false);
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

                    <input disabled type="email" name="email" value={formData.email} placeholder="Email Address" />

                    <input type="tel" name="phonenumber" value={formData.phonenumber} placeholder="Phone Number" onChange={handleInput} />

                    {/* Nation */}
                    <select
                        value={selectedNation}
                        onChange={(e) => {
                            const value = e.target.value;

                            setSelectedNation(value);
                            setSelectedRegion("");
                            setSelectedLocals("");
                            setSelectedChapter("");

                            setRegions([]);
                            setLocals([]);
                            setChapters([]);
                        }}
                    >
                        <option value="">Select Nation</option>
                        {nations.map((obj: any) => (
                            <option key={obj._id} value={obj._id}>
                                {obj.name}
                            </option>
                        ))}
                    </select>

                    {/* Region */}
                    {selectedNation && (
                        <select
                            value={selectedRegion}
                            onChange={(e) => {
                                const value = e.target.value;

                                setSelectedRegion(value);
                                setSelectedLocals("");
                                setSelectedChapter("");

                                setLocals([]);
                                setChapters([]);
                            }}
                        >
                            <option value="">Select Region</option>
                            {regions.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Local */}
                    {selectedRegion && (
                        <select
                            value={selectedLocals}
                            onChange={(e) => {
                                const value = e.target.value;

                                setSelectedLocals(value);
                                setSelectedChapter("");

                                setChapters([]);
                            }}
                        >
                            <option value="">Select Local</option>
                            {locals.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Chapter */}
                    {selectedLocals && (
                        <select value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)}>
                            <option value="">Select Chapter</option>
                            {chapters.map((obj: any) => (
                                <option key={obj._id} value={obj._id}>
                                    {obj.name}
                                </option>
                            ))}
                        </select>
                    )}

                    <button type="button" className="register-btn" onClick={handleSubmit} disabled={isRegistering}>
                        {isRegistering ? "Registering..." : "Register Now"}
                    </button>
                </form>
            </div>
        </div>
    );
}