import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import courses from "../data/courses";

function CourseDetails() {
    const { id, lessonId } = useParams();
    const navigate = useNavigate();
    // const location = useLocation();
    const course = courses.find(c => c.id === Number(id));
    const [selectedLesson, setSelectedLesson] = useState(null);

    useEffect(() => {
        if (!course || !Array.isArray(course.lessons)) return;

        let lesson;
        if (lessonId) {
            lesson = course.lessons.find(l => l.id === Number(lessonId));
        }

        if (!lesson) {
            lesson = course.lessons[0];
            navigate(`/courses/${course.id}/lessons/${lesson.id}`, { replace: true });
        }

        setSelectedLesson(lesson);
    }, [lessonId, course, navigate]);

    if (!course) return <h2>Course not found</h2>;
    const lessonsExist = Array.isArray(course.lessons) && course.lessons.length > 0;

    return (
        <div className="container mt-4">
            <Link to="/courses" className="btn btn-secondary mt-4">Back to Courses</Link>

            <div className="mb-4 p-3 bg-light border rounded">
                <h1>{course.title}</h1>
                <p>{course.description}</p>
                <p><strong>Instructor:</strong>{course.instructor}</p>
                <p><strong>Duration:</strong>{course.duration}</p>
            </div>
            <div className="row mt-4">
                <div className="col-md-4">
                    <h3>Lessons</h3>
                    {lessonsExist ? (<ul className="list-group">
                        {course.lessons.map(lesson => (
                            <li key={lesson.id}
                                className={`list-group-item ${selectedLesson?.id === lesson.id ? "active" : ""}`} style={{ cursor: "pointer" }}
                                onClick={() => navigate(`/courses/${course.id}/lessons/${lesson.id}`)} > {lesson.title}</li>
                        ))}
                    </ul>) : (<p>No lessons available for this course.</p>)}
                </div>
                <div className="col-md-8 mt-3 mt-md-0">
                    {selectedLesson && (
                        <div className="p-3 border rounded bg-light">
                            <h4>{selectedLesson.title}</h4>
                            <p>{selectedLesson.content}</p>
                            {selectedLesson.videoUrl && (
                                <div className="mb-3">
                                    <iframe width="100%" height="400" src={selectedLesson.videoUrl}
                                        title={selectedLesson.title} frameBorder="0" allowFullScreen
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
                                </div>
                            )}
                            {selectedLesson.image && (
                                <img src={selectedLesson.image} alt={selectedLesson.image}
                                    className="img-fluid mb-3 rounded" />
                            )}
                            <div className="d-flex justify-content-between mt-4">
                                <button
                                    className="btn btn-outline-primary"
                                    onClick={() => {
                                        const currentIndex = course.lessons.findIndex(
                                            l => l.id === selectedLesson.id
                                        );
                                        if (currentIndex > 0) {
                                            const prevLesson = course.lessons[currentIndex - 1];
                                            navigate(`/courses/${course.id}/lessons/${prevLesson.id}`);
                                        }
                                    }}
                                    disabled={course.lessons.findIndex(l => l.id === selectedLesson.id) === 0}>← Previous</button>
                                <button
                                    className="btn btn-outline-primary"
                                    onClick={() => {
                                        const currentIndex = course.lessons.findIndex(
                                            l => l.id === selectedLesson.id
                                        );
                                        if (currentIndex < course.lessons.length - 1) {
                                            const nextLesson = course.lessons[currentIndex + 1];
                                            navigate(`/courses/${course.id}/lessons/${nextLesson.id}`);
                                        }
                                    }}
                                    disabled={course.lessons.findIndex(l => l.id === selectedLesson.id) === course.lessons.length - 1}>Next →</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CourseDetails;
/*
استخدم React.lazy + Suspense لتأجيل تحميل صفحات الدروس أو CourseDetails.
import React, { Suspense, lazy } from "react";
const CourseDetails = lazy(() => import("./pages/CourseDetails"));

<Suspense fallback={<div>Loading...</div>}>
  <CourseDetails />
</Suspense>

2️⃣ الكود الخاص باختصارات لوحة المفاتيح
useEffect(() => {
  const handleKeyDown = (e) => {
    if (!selectedLesson || !lessonsExist) return;

    if (e.key === "ArrowLeft") goToPrevLesson();
    if (e.key === "ArrowRight") goToNextLesson();
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, [selectedLesson]);


*/