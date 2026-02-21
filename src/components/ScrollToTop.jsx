import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
    const { pathname } = useLocation();
    const [show, setShow] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 200);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollUp = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        show && (
            <button
                onClick={scrollUp}
                style={{
                    position: "fixed", bottom: "30px", right: "30px", background: "#0d6efd", color: "white", border: "none",
                    borderRadius: "50%", width: "45px", height: "45px", fontSize: "18px", cursor: "pointer", zIndex: 1000
                }} >
                <i className="fas fa-arrow-up"></i>
            </button>
        )
    );
}

export default ScrollToTop;