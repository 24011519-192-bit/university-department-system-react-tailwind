import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/page';
import About from './pages/About/page';
import Faculty from './pages/Faculty/page';
import Courses from './pages/Courses/page';
import Announcements from './pages/Announcements/page';
import Resources from './pages/Resources/page';
import Research from './pages/Research/page';
import Events from './pages/Events/page';
import Admissions from './pages/Admissions/page';
import Contact from './pages/Contact/page';
import Gallery from './pages/Gallery/page';
import Login from './pages/Login/page';
import Register from './pages/Register/page';
import Dashboard from './pages/Dashboard/page';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/research" element={<Research />} />
        <Route path="/events" element={<Events />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
