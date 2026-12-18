import Header from "./components/header";
import Footer from "./components/footer";
import "./App.css";

function App() {
  
  return (
    <div className="container">
      <Header/>

      <main>

        <section id="home" className="hero">
          <div className="hero-text">
            <h2>Hello! Welcome to My Portfolio</h2>
            <h1>I'm Arooj Fatima</h1>
            <h3>IT Student | Future Developer</h3>

            <p>
              I am a university student who loves learning
              programming and exploring new technologies.
            </p>

            <a href="#about" className="btn">Explore More</a>
          </div>
        </section>

        <section id="about" className="about">
          <h2>About Me</h2>

          <article>
            <p>
              My name is Arooj Fatima. I am studying
              Associate Degree in Cyber Security (AD-CYS)
              in the Information Technology department.
            </p>

            <p>
              I am interested in web development,
              programming and computer technologies.
              My aim is to become a successful IT professional.
            </p>
          </article>
        </section>

        <section id="education" className="education">
          <h2>My Education</h2>

          <div className="info-box">
            <h3>University Student</h3>
            <p>Degree: Associate Degree in Cyber Security</p>
            <p>Department: Information Technology</p>
          </div>
        </section>

        <section id="skills" className="skills">
          <h2>My Skills</h2>

          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React JS</li>
            <li>Python</li>
            <li>Web Development</li>
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2>Contact Me</h2>
          <p>Thank you for visiting my portfolio!</p>
        </section>

      </main>
      <Footer/>

    </div>
  )
}

export default App;
