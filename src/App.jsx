import React from "react";  
import Header from "./components/header.jsx";
import AboutMe from "./components/aboutme.jsx";
import Skills from "./components/skills.jsx";
import Hobbies from "./components/hobbies.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <AboutMe />
      <Skills />
      <Hobbies />
    </div>
  );
}

export default App;