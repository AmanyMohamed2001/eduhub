import { useLocation, Link } from "react-router-dom";

function Videos() {
    const location = useLocation();
    const activity = location.state?.activity;
    const videosData = {
        "Learn the letters.": ["/images/wEwxsYLFjcs.mp4", "/images/AO18uSqDAjI.mp4"],
        //"Learn the letters.": [],
        "Numbers.": ["/images/o43ZteVMQHQ.mp4", "/images/IX2VaFkxUEk.mp4"],
        // "Colors and drawing.": [],
        "world languages": ["/images/en5n2i-YFss.mp4"],
        "computer": ["/images/kPasTK2MpJU.mp4"],
        "stories": ["/images/jAwSHzffOSY.mp4"]
    };

    return (<>
        <div className="container text-white my-5">
            <Link to="/learn-play" className="btn btn-success mt-4">Back to Courses</Link>
            <h1 className="text-success mb-4 p-4">Video for {activity}</h1>
            <h4 className="mb-4">Watch fun and educational videos to help you learn faster...</h4>
            <div className="row g-4">
                {videosData[activity]?.map((video, index) => (
                    <div className="col-md-6" key={index}>
                        <video src={video} controls className="w-100 rounded" />
                    </div>
                ))}
            </div>
        </div>
    </>);
}

export default Videos;