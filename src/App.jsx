import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import HtmlPage from './pages/HtmlPage';
import CssPage from './pages/CssPage';
import JsPage from './pages/JsPage';
import ReactPage from './pages/ReactPage';
import ContactForm from './components/ContactForm';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <NavBar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/html" element={<HtmlPage />} />
            <Route path="/css" element={<CssPage />} />
            <Route path="/javascript" element={<JsPage />} />
            <Route path="/react" element={<ReactPage />} />
            <Route path="/contacto" element={<ContactForm />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;