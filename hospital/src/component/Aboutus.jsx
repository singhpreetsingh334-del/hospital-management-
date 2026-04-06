import React from "react";
import "../css/Aboutus.css";
import endodoc from"../img/endo doc.png";
import serviceimg from"../img/service-img.png";
import maledoc from"../img/male doc.jpg";
import aboutthumb from"../img/about_thumb.jpg";
import girldoc from"../img/girl doc.png";
import femaledoc from"../img/female doc.png";
import herothumb from"../img/hero-thumb.png";
import ladiidoctor from"../img/ladii doctor.png";
import doctor from"../img/doctor.png";
import girldoctors from"../img/girl doctors.jpg";

const AboutUs = () => {
    const services = [
    {
      id: 1,
      title: "Endocrinology",
      desc: "Add Your Heading Text Here. Alternative innovation to ethical network environmental whiteboard.",
      image: endodoc,
    },
    {
      id: 2,
      title: "Surgery",
      desc: "Add Your Heading Text Here. Alternative innovation to ethical network environmental whiteboard.",
      image: serviceimg,
      active: true,
    },
    {
      id: 3,
      title: "Orthopedics",
      desc: "Add Your Heading Text Here. Alternative innovation to ethical network environmental whiteboard.",
      image: maledoc,
    },
  ];
const doctors = [

  {
    id: 1,
    name: "Lnez Weeks",
    role: "Surgeon",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Laura Bentley",
    role: "Hyperlanior",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Lussa Smith",
    role: "Surgeon",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Karlsh Wood",
    role: "MD",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Johan Smith",
    role: "Surgeon",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "David wood",
    role: "Developer",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80",
  },
];
  return (
    <>
    <section className="about-hero">
      <div className="overlay">
        <h1>About Us</h1>
        <p>
          <span className="home">Home</span> <span className="arrow">»</span>{" "}
          About Us
        </p>
      </div>
    </section>
    <>
     <section className="hero">
      <div className="hero-container">
        
     
        <div className="hero-img left">
          <img
            src={aboutthumb}
            alt="doctor"
          />
        </div>

       
        <div className="hero-content">
          <p className="subtitle">About Mediket</p>
          <h1>
            Experience the Future <br />
            Medical Care Unmatched <br />
            Excellence
          </h1>
          <p className="desc">
            Completely covalent functionalities and positioning infomediaries
            initiate exceptional niche vectors processes.
          </p>

          <button className="btn">Click Here →</button>

         
          <div className="stats">
            <div>
              <h2>90k+</h2>
              <p>Year Experience</p>
            </div>
            <div>
              <h2>16k+</h2>
              <p>Skilled Trainers</p>
            </div>
            <div>
              <h2>2k+</h2>
              <p>Happy Member</p>
            </div>
          </div>
        </div>

       
        <div className="hero-img right">
          <img
            src={girldoc}
            alt="doctor"
          />
        </div>
      </div>
    </section></>
     <section className="service">
      <div className="service-container">

      
        <div className="service-cards">

          <div className="card">
            <img
              src={femaledoc}
              alt="neuro"
            />
            <span className="tag">Neurology</span>
            <h3>Neuro Surgery Threat</h3>
          </div>

          <div className="card">
            <img
              src={herothumb}
              alt="surgery"
            />
            <span className="tag">Surgery</span>
            <h3>Managing Epilepsy</h3>
          </div>

        </div>

       
        <div className="service-content">
          <p className="subtitle">💠 Service We Provide</p>

          <h1>
            Empowering Your Health <br />
            Specialized Service
          </h1>

          <ul>
            <li>Providing Compassionate Care</li>
            <li>Brings Innovation and Care Together</li>
            <li>From Prevention to Recovery</li>
          </ul>

          <div className="arrows">
            <button>←</button>
            <button>→</button>
          </div>

          <div className="badge">
            <h2>12+</h2>
            <p>Satisfied Patients</p>
          </div>
        </div>

      </div>
    </section>
     <section className="testimonial">
      <div className="testimonial-container">

        
        <div className="testimonial-img">
          <img
            src={doctor}
            alt="doctor"
          />

          
          <div className="floating-card">
            <div className="icon">💬</div>
            <h2>6k+</h2>
            <p>Our All Customers</p>
          </div>
        </div>

        
        <div className="testimonial-content">
          <p className="subtitle">💠 Testimonials</p>

          <h1>
            Trusted Care and Proven <br />
            Satisfactions
          </h1>

          <div className="quote">❝❝</div>

          <p className="desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

   
          <div className="stars">
            ⭐ ⭐ ⭐ ⭐ ☆
          </div>

          
          <div className="user">
            <img
              src={ladiidoctor}
              alt="user"
            />
            <div>
              <h4>Title #2</h4>
              <p>Web Developer</p>
            </div>
          </div>
        </div>

      </div>
    </section>
    <section className="services-section">
  <div className="services-container">
    <div className="services-left">
      <p className="services-label">Service We Provide</p>

      <h2 className="services-heading">
        Empowering Your Health
        <br />
        Specialized Service
      </h2>

      <p className="services-text">
        Completely e-enable covalent functionalities and market positioning
        infomediaries. Interactively initiate exceptional
      </p>

      <button className="services-btn">
        All Services <span>↗</span>
      </button>

      <div className="services-main-image-wrapper">
        <img
          src={girldoctors}
          alt="girlDoctors"
          className="services-main-image"
        />
        <div className="services-slider-dot"></div>
      </div>
    </div>

    <div className="services-right">
      {services.map((item) => (
        <div
          className={`service-card ${item.active ? "active-card" : ""}`}
          key={item.id}
        >
          <div className="service-card-image-box">
            <img
              src={item.image}
              alt={item.title}
              className="service-card-image"
            />
          </div>

          <div className="service-card-content">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <button className="read-more-btn">Read More</button>
          </div>

          {item.title === "Orthopedics" && (
            <div className="service-card-icon">▶</div>
          )}
        </div>
      ))}
    </div>
  </div>
</section>
     <section className="doctors-section">
      <p className="section-subtitle">Meet Doctors</p>
      <h2 className="section-title">Meet Our Heart Specialists</h2>

      <div className="doctors-grid">
        {herothumb.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <img src={girldoc} alt={doctor.name} className="doctor-image" />

            <div className="doctor-info">
              <div>
                <h3>{doctor.name}</h3>
                <p>{doctor.role}</p>
              </div>

              <button className="arrow-btn">→</button>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  
  );
};

export default AboutUs;