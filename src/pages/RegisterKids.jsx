import { Link } from "react-router-dom";


function RegisterKids() {

    return (<>
        <div classNameName="container my-5 ">
            <div className="text-center mb-5">
                <h1 className="fw-bold text-white p-5">Welcome, champ!</h1>
                <h4 className="text-white">Here we will learn, play and become smarter every day.</h4>
            </div>
            <div className="row g-4 mb-5 p-5">
                <div className="col-md-4">
                    <div className="card h-100 text-center shadow-sm">
                        <div className="card-body">
                            <h3>Letters</h3>
                            <p>We will learn the letters in an easy and fun way</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 text-center shadow-sm">
                        <h3>Numbers</h3>
                        <p>The numbers will be an easy game</p>
                    </div>
                </div>
                <div className="card h-100 text-center shadow-sm">
                    <h3>colors</h3>
                    <p>We learn colors, we draw, and we have fun.</p>
                </div>
            </div>
        </div>
        <div className="alert alert-info text-center mb-5">
            <h4 className="mb-3">⭐ Tips for every champion ⭐</h4>
            <p>Ask if you don't understand</p>
            <p>Making a mistake is not a shame.</p>
            <p>Play and learn</p>
            <div className="text-center">
                <h4>Ready to begin the journey?</h4>
                <Link to="/register" className="btn btn-primary btn-lg">Start now</Link>
            </div>
        </div>
    </>);
}
export default RegisterKids;