import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home";
import About from "./components/About.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails.jsx";
import Login from "./pages/Login.jsx";
import Lessons from "./pages/Lessons.jsx";
import LessonItem from "./components/LessonItem.jsx";
import RegisterKids from "./pages/RegisterKids.jsx";
import LearnPlay from "./pages/LearnPlay.jsx";
import FunStories from "./pages/FunStories.jsx";
import Challenges from "./pages/Challenges.jsx";
import Videos from "./pages/Videos.jsx";
import TipsAwards from "./pages/TipsAwards.jsx";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";


function App() {
  return (<>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
        <Route path="/courses/:id" element={<ProtectedRoute><CourseDetails /></ProtectedRoute>} />
        <Route path="/courses/:id/lessons/:lessonId" element={<ProtectedRoute><CourseDetails /></ProtectedRoute>} />
        <Route path="/lessons" element={<ProtectedRoute><Lessons /></ProtectedRoute>} />
        <Route path="/lesson/:slug" element={<ProtectedRoute><LessonItem /></ProtectedRoute>} />
        <Route path="/register/kids" element={<ProtectedRoute><RegisterKids /></ProtectedRoute>} />
        <Route path="/learn-play" element={<ProtectedRoute><LearnPlay /></ProtectedRoute>} />
        <Route path="/fun-stories" element={<ProtectedRoute><FunStories /></ProtectedRoute>} />
        <Route path="/challenges" element={<ProtectedRoute><Challenges /></ProtectedRoute>} />
        <Route path="/videos" element={<ProtectedRoute><Videos /></ProtectedRoute>} />
        <Route path="/tips-awards" element={<ProtectedRoute><TipsAwards /></ProtectedRoute>} />
      </Routes>
      <ScrollToTop />
      <Footer />
    </BrowserRouter>



  </>);
}

export default App;
