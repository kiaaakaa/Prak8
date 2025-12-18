import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {

  return (
    <div style={{ 
      margin: 0,
      fontFamily: '"Open Sans", sans-serif',
      backgroundColor: '#f2f2f2',
      display: 'grid',
      gridTemplateAreas: '"header" "main" "footer"',
      gridTemplateRows: 'auto 1fr auto',
      gridTemplateColumns: '1fr',
      minHeight: '100vh'
    }}>
      <Navbar />
      
      <main style={{
        gridArea: 'main',
        display: 'grid',
        justifyContent: 'center',
        padding: '40px 20px',
        gap: '20px'
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer style={{
        gridArea: 'footer',
        backgroundColor: '#fff',
        borderTop: '3px solid #FFC0CB',
        textAlign: 'center',
        padding: '15px',
        color: '#ff7fa0',
        fontWeight: 'bold'
      }}>
        © 2025 MyProfile | All Rights Reserved
      </footer>
    </div>
  );
}