import { Link, useParams } from "react-router-dom";
//import Lessons from "../pages/Lessons";

const lessonContent = {
    python: {
        title: "Python Programming",
        image: "/images/Python Coding Symbol.jpg",
        sections: [{
            heading: "What is Python?",
            text: "Python is a high-level programming language known for its simplicity and readability. It is designed to help developers write clear and logical code for both small and large-scale projects. Python is widely used by beginners and professionals alike because of its easy syntax and powerful capabilities..."
        }, {
            heading: "Why Learn Python?",
            text: "Learning Python opens the door to many fields such as web development, data science, artificial intelligence, and automation. It allows developers to build applications faster and focus more on problem-solving rather than complex syntax...",
        }, {
            heading: "Where is Python used?",
            text: "Python is used by major companies like Google, Netflix, and Instagram. It is commonly applied in backend development, machine learning, data analysis, scientific computing, and even game development...",
        },],
    },
    Java: {
        title: "Java Programming",
        image: "/images/22ea788adecef348512c6c5e9d67425f.jpg",
        sections: [{
            heading: "What is Java?",
            text: "Java is a powerful, object-oriented programming language designed to be portable and secure. It allows developers to write code once and run it anywhere, making it one of the most reliable languages for large-scale applications...",
        }, {
            heading: "Why Learn Java?",
            text: "Java is widely used in enterprise systems and Android development. Learning Java gives you strong programming fundamentals and prepares you to work on complex and scalable software projects...",
        }, {
            heading: "Where is Java used?",
            text: "Java is used in banking systems, Android apps, web servers, and enterprise software. Many global companies rely on Java for mission-critical applications.",

        },],
    },
    Cpp: {
        title: "Cpp Programming",
        image: "/images/ChatGPT Image Feb 17, 2026, 06_56_20 PM.jpg",
        sections: [{
            heading: "What is Cpp?",
            text: "A language that combines the speed and memory-directed capabilities of C with object-oriented programming (OOP)... Object-oriented: Supports classes and objects, making code organization and reuse easier... Fast and efficient: Directly compiles to machine code, making it ideal for high-performance applications... Cross-platform: Runs on various operating systems such as Windows, Linux, and macOS...",
        }, {
            heading: "Why Learn Cpp?",
            text: "Programming and development of game engines (such as Unreal Engine) and operating systems... Browsers (such as Google Chrome) and graphics applications....Medical devices and smartwatches... Programming competitions: the first choice for problem-solving and competitive programming.C++ is a fundamental language for systems programming due to its close proximity to system hardware components, giving it a powerful advantage in controlling device resources and memory...",
        }, {
            heading: "Where is Cpp used?",
            text: "Created by Dane Bjarne Stroustrup at Bell Labs in 1979, C++ was developed to bridge the gap between high-level (easy to write) and low-level (fast, hardware-friendly) programming languages. The goal was to achieve the speed of C while adding robust organizational features for large software projects, as ++ is the incremental operator in C, meaning one more than C...",
        }],
    },
    Spanish: {
        title: "Spanish",
        image: "/images/6c67efb979b63aea79036f36f89056a4.jpg",
        sections: [{
            heading: "What is Spanish?",
            text: "Spanish, like French, Italian, Romanian, and Portuguese, is a Romance language that evolved from vernacular Latin. It originated in the Iberian Peninsula, the southwestern corner of Europe, which includes present-day Spain and Portugal.The Castilian dialect, an extension of vernacular Latin (from the Castile region of Spain), blended with the Arabic dialect spoken by the Moors, who conquered parts of the region, to form what became Standard Spanish in the 13th century. Andalusian Spanish emerged around the same time and is still spoken in parts of southern Spain...",
        }, {
            heading: "Why Learn Spanish?",
            text: "Spanish is the second most widely spoken native language in the world, which means a wealth of opportunities for learners. You can learn Spanish for travel, work, or to communicate with your neighbors. Furthermore, it's one of the easiest languages ​​for English speakers to learn...",
        }, {
            heading: "Where is Spanish used?",
            text: "Spanish is the official language in the following twenty countries, in addition to Puerto Rico: Argentina, Bolivia, Chile, Colombia, Costa Rica, Cuba, Dominican Republic, Ecuador, El Salvador, Equatorial Guinea, Guatemala,Honduras, Mexico, Nicaragua, Panama, Paraguay, Peru, Spain, Uruguay, and Venezuela. Although not an official language, Spanish is widely spoken in the United States, Belize, Andorra, and Gibraltar...",
        },],
    },
    Japanese: {
        title: "Japanese",
        image: "/images/ChatGPT Image Feb 17, 2026, 06_59_08 PM.jpg",
        sections: [{
            heading: "What is Japanese?",
            text: "Japan is a stunning island nation in East Asia, known as the Land of the Rising Sun. A unique blend of ancient traditions and cutting-edge modernity, it boasts the world's third-largest economy. Its capital is Tokyo, and it is renowned for its discipline, technology, samurai, and anime. It lies in the Pacific Ocean, east of China and Korea...",
        }, {
            heading: "Why Learn Japanese?",
            text: "Development: A global leader in technology, electronics, and robotics.Culture: A captivating blend of tradition (such as tea, kimonos, and samurai) and modernity (anime and manga).Nature: Mount Fuji, volcanoes, and rich biodiversity.People: Known for their discipline, respect for time, and longevity.Economy: The world's third-largest economy...",
        }, {
            heading: "Where is Japanese used?",
            text: "Location: Situated in the far east of Asia, in the Pacific Ocean. Origin: The Japanese people are descended from a mixture of ancient peoples and were historically influenced by China and Korea. Why is it called Japan? Because it is located in the far east, the sun rose on it first, hence the name..."
        },],
    },
    Web: {
        title: "Web Project",
        image: "/images/ChatGPT Image Feb 17, 2026, 06_59_09 PM.jpg",
        sections: [{
            heading: "What is Web Project?",
            text: "A web project is the process of developing a website or online application (WWW), encompassing the design and development of the user interface and backend programming. Its aim is to organize and deliver interactive services or content, and it includes HTML/CSS files and possibly a database...",
        }, {
            heading: "Why Learn Web Project",
            text: "Global access: Being present anytime, anywhere. Automation and speed: Automating tasks and services. Interaction: Delivering an excellent user experience (UX) that enhances service effectiveness...",
        }, {
            heading: "Where is Web Project used?",
            text: "Projects are designed to meet specific needs, such as: solving real problems: developing a website for direct car booking or facilitating the purchase process. Showcasing work (Portfolio): building personal websites to display the skills of programmers or designers. Disseminating information: sharing educational or scientific content. E-commerce: selling products or services online..",
        },],
    },
};


function LessonItem() {
    const { slug } = useParams();
    const lesson = lessonContent[slug];
    if (!lesson) {
        return (<>
            <div className="container my-5 text-center">
                <h1>Lesson not found</h1>
                <Link className="btn btn-primary mt-3" to="/lesson">Back toLesson</Link>
            </div>
        </>);
    }

    return (<>
        <div className="container my-5">
            <Link className="btn btn-outline-secondary mb-4" to="/lessons">← Back to Lessons</Link>
            <div className="card shadow-lg border-0">
                <img src={lesson.image} alt={lesson.title} className="card-img-top w-50 h-100" style={{ height: "320px", objectFit: "cover" }} />
                <div className="card-body p-5">
                    <h1>{lesson.title}</h1>
                    {lesson.sections.map((section, index) => (
                        <div className="mb-4" key={index}>
                            <h4>{section.heading}</h4>
                            <p>{section.text}</p>
                        </div>
                    ))}
                    <div className="alert alert-info mt-4">
                        <h3> This lesson overview helps you understand the topic before starting practical lessons...</h3>
                    </div>
                </div>
            </div>
        </div>
    </>);
}
export default LessonItem;