import courses from "../data/courses";
import CourseCard from "../components/CourseCard";



function Courses() {
    return (<>
        <div className="container mt-4">
            <h1 className="mb-4 text-center">Our Courses</h1>
            <div className="row g-4">
                {courses.map(course => (<CourseCard key={course.id} course={course} />))}
            </div>
        </div>
    </>);
}
export default Courses;
//<h3>{course.title} ({course.lessons.length} Lessons)</h3>