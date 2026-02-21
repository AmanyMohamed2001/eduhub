import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem("auth") === "true";

    const handleLogout = () => {
        localStorage.removeItem("auth");
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container">
                <Link className="navbar-brand" to="/">EduHub</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/courses">Courses</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/lessons">Lessons</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/learn-play">Learn & Play</Link></li>
                    </ul>

                    <ul className="navbar-nav">
                        {!isLoggedIn ? (<li className="nav-item"> <Link className="nav-link" to="/login">Login</Link> </li>) : (
                            <li className="nav-item"><button className="btn btn-outline-danger" onClick={handleLogout}> Logout </button> </li>)}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;