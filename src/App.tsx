import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AnimatePresence } from 'framer-motion';
export function App() {
  return <Router>
      <div className="flex flex-col min-h-screen bg-slate-50">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>;
}