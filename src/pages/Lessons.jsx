import { Link, useLocation } from "react-router-dom";

const lessonsData = [{
    slug: "python",
    title: "Python",
    image: "/images/Python Coding Symbol.jpg",
    decription: "An easy-to-learn programming language, suitable for beginners.....",
    details: "We use Python for web development, data analysis, artificial intelligence, and interactive programming. Learning it gives you a strong foundation for any software project....."
},
{
    slug: "Java",
    title: "Java",
    image: "/images/22ea788adecef348512c6c5e9d67425f.jpg",
    decription: "A powerful language for enterprise and Android applications.....",
    details: "Java It is characterized by stability and strength, and is used to develop large programs, Android applications, and internet servers...."
},
{
    slug: "Cpp",
    title: "C++",
    image: "/images/ChatGPT Image Feb 17, 2026, 06_56_20 PM.jpg",
    decription: "A fast and powerful language for advanced programming...",
    details: "C++ is excellent for developing games, systems, and software that require very high performance...."
},
{
    slug: "Spanish",
    title: "Spanish",
    image: "/images/6c67efb979b63aea79036f36f89056a4.jpg",
    description: "A widely spoken language around the world...",
    details: "Learning Spanish helps you travel, study, and connect with millions of people in America and Europe...",
},
{
    slug: "Japanese",
    title: "Japanese",
    image: "/images/ChatGPT Image Feb 17, 2026, 06_59_08 PM.jpg",
    description: "A language rich in culture and arts...",
    details: "It helps you understand Japanese culture, work with technology companies, and open up new educational horizons....",
},
{
    slug: "Web",
    title: "Web Project",
    image: "/images/ChatGPT Image Feb 17, 2026, 06_59_09 PM.jpg",
    description: "A practical project for learning programming in a fun way...",
    details: "Through practical application, you learn HTML, CSS, and JavaScript and understand how to build a complete website step by step....",
},
];

function Lessons() {
    const location = useLocation();

    return (<>
        <div key={location.pathname} className="lessons-page container my-5 ">
            <h1 className="text-center mb-5 text-white">Discover the lessons and skills....</h1>
            <div className="row g-4">
                {lessonsData.map((lesson, idx) => (
                    <div key={idx} className="col-md-4">
                        <div className="card lesson-card h-100 shadow-sm">
                            <img src={lesson.image} alt={lesson.title} className="card-img-top" />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{lesson.title}</h5>
                                <p className="card-text">{lesson.description}</p>
                                <p className="card-details">{lesson.details}</p>
                                <Link to={`/lesson/${lesson.slug}`} className="btn btn-primary mt-auto start-btn">Start now</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        .lesson-card {
          border-radius: 12px;
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
        }
        .lesson-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.3);
        }
        .lesson-card img {
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          height: 180px;
          object-fit: cover;
          transition: transform 0.3s;
        }
        .lesson-card:hover img {
          transform: scale(1.05);
        }
        .start-btn {
          transition: transform 0.3s;
        }
        .lesson-card:hover .start-btn {
          transform: scale(1.05);
        }
        .card-details {
          font-size: 0.9rem;
          color: #555;
          margin-top: 0.5rem;
        }
      `}</style>
        </div>
    </>);
}

export default Lessons;
