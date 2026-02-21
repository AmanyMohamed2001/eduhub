import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (<>
        <div className="container home mt-4">
            <section className="hero animate">
                <h1>Learn languages… and understand the world around you.</h1>
                <p className="intro">Languages ​​are the foundation upon which we build knowledge and communicate with the world.

                    Whether they are programming languages ​​for creating websites and applications, or communication languages ​​for expressing our ideas and culture,

                    learning languages ​​opens new horizons and gives you greater opportunities for growth and development.</p>
                <Link to="/courses"><button className="btn btn-primary mt-4">Go to Courses</button></Link>
            </section>
            <section className="languages">
                <div className="card js animate">
                    <h3>JavaScript</h3>
                    <p>A programming language used to make websites interactive and dynamic.
                        It is one of the most important programming languages ​​for any web developer.</p>
                </div>
                <div className="card react animate">
                    <h3>React</h3>
                    <p>A JavaScript-based library for building fast and organized user interfaces, used in large, modern applications.</p>
                </div>
                <div className="card ar animate">
                    <h3>Arabic</h3>
                    <p>A rich language helps in correct expression, building sound thinking, and improving reading and writing skills.</p>
                </div>
                <div className="card en animate">
                    <h3>English</h3>
                    <p>A global language for education, work and technology; learning it opens wide doors to knowledge and opportunities.</p>
                </div>
                <div className="card fr animate">
                    <h3>French</h3>
                    <p>Language, culture, and art help to communicate with different societies and add great cognitive value.</p>
                </div>
            </section>

        </div>
    </>);
}

export default Home;
