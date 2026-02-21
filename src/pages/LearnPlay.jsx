import { Link } from "react-router-dom";

//      
function LearnPlay() {
    const activities = [{
        title: "Learn the letters.",
        description: "Learning letters helps children recognize words easily and improves reading skills!",
        image: "/images/69ddce75843b2394b4bd5563e94a9575.jpg",
        link: "/activities/letters"
    }, {
        title: "Numbers.",
        description: "Numbers aren't difficult, we'll learn them by playing!",
        image: "/images/8fa9fc34f07ead008268f2f2d3bab08f.jpg",
        link: "/activities/numbers"
    }, {
        title: "world languages",
        description: "We learn simple words in different languages!",
        image: "/images/48f9d9c4278db3c5b1e8dd75e7df732f.jpg",
        link: "/activities/languages",
    }, {
        title: "computer",
        description: "We learn computer basics in an easy and fun way!",
        image: "/images/35b8142c523faba152e87c85c4923baf.jpg",
        link: "/activities/computer"
    }, {
        title: "stories",
        description: "We talk about stories and their homosexual events and adventures, and the best thing about them is that they are funny and useful....",
        image: "/images/0dbc5aced00a05e55968688ecac28e38.jpg",
        link: "/activities/stories"
    },];

    return (<>
        <div className="container my-5">
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">Welcome to Learn & Play!</h1>
                <p>Choose the activity you love and enjoy learning and playing together.</p>
            </div>
            <div className="row g-4">
                {activities.map((act, index) => (
                    <div className="col-md-4" key={index}>
                        <div className="card h-100 shadow-sm">
                            <img src={act.image} className="card-img-top" alt={act.title} style={{ height: "180px", objectFit: "cover" }} />
                            {act.video && (<video src={act.video} controls className="card-img-top" style={{ height: "180px", objectFit: "cover" }}></video>)}
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{act.title}</h5>
                                <p className="card-text">{act.description}</p>
                                <Link to="/tips-awards" className="btn btn-outline-success" state={{ activity: act.title }}>Tips & Awards</Link>
                                <Link to="/videos" className="btn btn-outline-secondary" state={{ activity: act.title }}> Watch Videos</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="alert alert-info text-center mt-5">
                <h4>Tip: Try a new activity every day and learn something fun!</h4>
            </div>
        </div>

    </>);
}
export default LearnPlay;   