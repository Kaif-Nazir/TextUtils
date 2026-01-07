import React, { useState } from 'react';
import './App.css';
import Navbar from './Component/Navbar';
// import About from './Component/About';
import TextArea from './Component/TextArea';
// import { BrowserRouter, Routes, Route } from "react-router-dom";


export default function App() {

  const [mode, setMode] = useState('light');

  const toggleMode = (selectedMode) => {
    setMode(selectedMode);

    if (selectedMode === 'light') {
      document.body.style.backgroundColor = 'white';
    } else if (selectedMode === 'green') {
      document.body.style.backgroundColor = 'green';
    } else if (selectedMode === 'blue') {
      document.body.style.backgroundColor = 'blue';
    } else if (selectedMode === 'dark') {
      document.body.style.backgroundColor = '#042743';
    }
  };

  return (
    <div className="App">
        <Navbar title="TextUtils" home="Home" about="About" mode={mode} toggleMode={toggleMode} />
        <TextArea mode={mode} />
      {/* <BrowserRouter>
        <Routes>
          <Route exact path="/about" element={<About />} />
          <Route exact path="/" element={<TextArea mode={mode} />} />
        </Routes>
      </BrowserRouter> */}
    </div >
  );
}
