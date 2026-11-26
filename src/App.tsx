import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import MenuBar from './Components/MenuBar/MenuBar'
import LeftAside from './Components/LeftAside/LeftAside'
import RightAside from './Components/RigthAside/RightAside'
import Footer from './Components/Footer/Footer'
import HomePage from './pages/HomePage.tsx'
import ArticlePage from './pages/ArticlePage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import LoginPage from './pages/LoginPage.tsx'

export default function App() {
  return (
    <div className="app-shell">
      <MenuBar />

      <div className="page-grid">
        <LeftAside />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/accueil" replace />} />
            <Route path="/accueil" element={<HomePage />} />
            <Route path="/article" element={<ArticlePage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="/contacts" element={<ContactPage />} />
            <Route path="/connexion" element={<LoginPage />} />
          </Routes>
        </main>

        <RightAside />
      </div>

      <Footer />
    </div>
  )
}