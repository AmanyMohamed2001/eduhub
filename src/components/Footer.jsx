import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-dark text-light mt-5 pt-4">
            <div className="container">
                <div className="row text-center text-md-start">
                    <div className="col-md-4 mb-3">
                        <h5 className="text-success">EduHub</h5>
                        <p className="small text-white">
                            An educational platform aimed at helping children and adults learn in an easy, fun, and simple way.
                            (منصة تعليمية تهدف إلى مساعدة الأطفال والكبار على التعلم بطريقه سهلة، ممتعة، وبسيطة.)
                        </p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h6 className="text-success">Quick links</h6>
                        <ul className="list-unstyled">
                            <li> <Link to="/" className="text-light text-decoration-none">Home</Link> </li>
                            <li> <Link to="/about" className="text-light text-decoration-none">About</Link> </li>
                            <li> <Link to="/courses" className="text-light text-decoration-none">Courses</Link> </li>
                            <li> <Link to="/login" className="text-light text-decoration-none">Login</Link> </li>
                        </ul>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h6 className="text-success">Contact</h6>
                        <p className="small mb-1"> info@eduhub.com</p>
                        <p className="small mb-1">📞للتواصل مع<a href="tel:01090409021" className="text-light text-decoration-none ms-1">01090409021</a></p>
                        <p className="small mb-1"> Online Learning Platform</p>
                    </div>
                </div>
                <div className="text-center my-3">
                    <button className="bg-transparent border-0 text-light mx-3 fs-5" onClick={() => window.open('https://facebook.com', '_blank')}><i className="fab fa-facebook"></i></button>
                    <button className="bg-transparent border-0 text-light mx-3 fs-5" onClick={() => window.open('https://google.com', '_blank')}><i className="fab fa-google"></i></button>
                    <button className="bg-transparent border-0 text-light mx-3 fs-5" onClick={() => window.open('https://github.com', '_blank')}><i className="fab fa-github"></i></button>
                </div>
                <hr className="border-secondary" />
                <div className="text-center pb-3 small">
                    © {new Date().getFullYear()} EduHub.(منصة تعليمية آمنة للأطفال – جميع الحقوق محفوظة) All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;