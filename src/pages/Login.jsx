import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            u =>
                u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
                u.password === password
        );

        console.log("USERS:", users);
        console.log("FOUND USER:", user);

        if (user) {
            localStorage.setItem("auth", "true");
            localStorage.setItem("currentUser", JSON.stringify(user));

            console.log("AUTH VALUE:", localStorage.getItem("auth"));

            setError("");
            navigate("/courses", { replace: true });
        } else {
            setError("Email or password is incorrect");
        }
    };
    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            console.log("Google User:", user);

            localStorage.setItem("auth", "true");
            localStorage.setItem("currentUser", JSON.stringify(user));
            setError("");
            navigate("/courses", { replace: true });
        } catch (err) {
            console.error(err);
            setError("Google login failed");
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "400px" }}>
            <h2 className="text-white mb-3">Login</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <input type="email" className="form-control mb-2" placeholder="Email"
                    value={email} onChange={e => setEmail(e.target.value)} required />
                <div className="input-group">
                    <input type={showPassword ? "text" : "password"} className="form-control m-2" placeholder="Password"
                        value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <button type="button" className="btn btn-outline-secondary m-2"
                        onClick={() => setShowPassword(!showPassword)}> {showPassword ? "🙈" : "👁️"}</button>
                </div>
                <button className="btn btn-primary mt-3">Login</button>
            </form>
            <div className="text-center">
                <p>Or login with:</p>
                <button className="btn btn-danger w-100 mb-2" onClick={handleGoogleLogin}>Google</button>

            </div>
        </div>

    );
}

export default Login;