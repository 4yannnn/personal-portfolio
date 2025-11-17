import react from "react";
function Skills() {
  return (
    <section className="skills">
        <h2>Skills</h2>
        
        <div className="skill-section">
        <h3>Technical Skills</h3>
        <ul>
          <li>JavaScript (ES6+)</li>
          <li>React (components, hooks, state management)</li>
          <li>HTML & CSS (responsive design, layouts)</li>
        </ul>
      </div>

      <div className="skill-section">
        <h3>Non-Technical Skills</h3>
        <ul>
          <li>Problem-solving</li>
          <li>Communication</li>
          <li>Teamwork & collaboration</li>
        </ul>
      </div>
    </section>
    );
}

export default Skills;