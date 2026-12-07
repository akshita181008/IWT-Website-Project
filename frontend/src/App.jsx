
import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Team from './pages/TeamPage'
import EventsPage from './pages/EventsPage'
import ProjectsPage from './pages/ProjectsPage'
import JoinPage from './pages/JoinPage'
import AdminLogin from './pages/AdminLogin'

function App() {
  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
      </Routes>
    </HashRouter>
  )
}

export default App
