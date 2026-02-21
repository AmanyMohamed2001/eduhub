import { Link } from "react-router-dom";


function CourseCard({ course }) {
    return (<>
        <div className="col--md-4">
            <div className="card h-100 shadow-lg">
                <div className="card-body">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                </div>
                <div className="card-footer bg-white border-0">
                    <Link className="btn btn-primary w-100" to={`/courses/${course.id}`}>View Course</Link>
                </div>
            </div>
        </div>
    </>);
}
export default CourseCard;