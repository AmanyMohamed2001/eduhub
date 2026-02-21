import { Link } from "react-router-dom";

function About() {
    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-9">
                    <div className="card border-0 shadow-lg rounded-4">
                        <div className="row g-0 align-items-center">
                            <div className="col-md-5">
                                <img src="/images/5628788ba02beb1033d1a9a56a5a2b79.jpg" alt="Education" className="img-fluid h-100 rounded-start-4" />
                            </div>
                            <div className="col-md-7">
                                <div className="card-body p-5 text-center">
                                    <div className="mb-3 fs-1"></div>
                                    <h2 className="text-success mb-4">
                                        من نحن؟ | About Us
                                    </h2>
                                    <p className="text-muted fs-5">
                                        هذا الموقع التعليمي تم إنشاؤه لمساعدة الأطفال والكبار
                                        على التعلم بطريقة سهلة، ممتعة، وبسيطة.
                                    </p>
                                    <p className="text-muted fs-5">
                                        نعتمد على الفيديوهات والشرح المبسط لتقديم محتوى تعليمي
                                        يساعد على الفهم بدون تعقيد أو ملل.
                                    </p>
                                    <p className="text-muted fs-6 mt-4">
                                        This educational platform was created to help both children
                                        and adults learn in a simple, fun, and engaging way.
                                    </p>
                                    <p className="text-muted fs-6">
                                        We provide educational content through videos and
                                        easy explanations to make learning enjoyable and effective.
                                    </p>
                                    <Link to="/login" className="btn btn-success mt-4 px-4 py-2 rounded-pill">ابدأ التعلم الآن</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;