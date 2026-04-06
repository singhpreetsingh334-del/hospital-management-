import React from "react";
import "../css/page2.css";

const AboutSection = () => {
  return (
    <section className="about">
      <div className="about-container">
    
        <div className="about-left">
          <p className="about-subtitle">About Mediket</p>

          <h1>
            Delivering Quality <br />
            Health’s Care for <br />
            Generations
          </h1>

          <div className="team-img">
            <img
              src="https://images.unsplash.com/photo-1580281657527-47b0f7e72e3b"
              alt="team"
            />
          </div>

          <button className="btn">More About →</button>
        </div>

       
        <div className="about-right">

          <div className="experience">
            <div className="circle">25+</div>
            <div>
              <h3>Years of Experience</h3>
              <p>
                Completely e-enable covalent functionalities and market
                positioning infomediaries initiate exceptional hospital supply
              </p>
            </div>
          </div>

          <ul className="features">
            <li>✔ Providing Compassionate Care</li>
            <li>✔ Brings Innovation and Care Together</li>
            <li>✔ From Prevention to Recovery</li>
          </ul>

          <h4>Anjelina Watson</h4>
          <p className="designation">Managing Director</p>

          <div className="doctor-img">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d"
              alt="doctor"
            />
            <span className="badge">17%</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;