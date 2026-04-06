import React from "react";
import "../css/Home.css";
import { FaXTwitter, FaLinkedinIn, FaFacebookF, FaArrowUpRightFromSquare } from "react-icons/fa6";

import {
  FaRegClock,
  FaUserDoctor,
  FaRegCalendarCheck, FaHeart, FaCheck, FaHeartPulse, 
  FaBriefcaseMedical, FaRegStar, FaArrowLeft,
   FaArrowRight, FaBehance, FaTwitter,FaUser,FaEnvelope,FaPhone,FaCalendar,FaBookmark,FaChevronDown,FaQuoteLeft,FaStar,FaPinterestP


} from "react-icons/fa6";
import {FiBell} from "react-icons/fi"
import { LuCross, LuPill, LuChartColumn, LuBadgeCheck } from "react-icons/lu";
import serviceimg03 from "../img/service-img-03.png"
import { useState } from "react";

// Apni images yaha import karo
import herothumb from "../img/hero-thumb.png";
import heartimg from "../img/heart img.png";
import aboutthumb from "../img/about_thumb.jpg";
import serviceimg05 from "../img/service-img-05.png";
import logo1 from "../img/logo1.jpeg";
import logo2 from "../img/logo2.jpeg";
import logo3 from "../img/logo3.jpeg";
import logo5 from "../img/logo5.jpeg";
import femaledoc from "../img/female doc.png";
import maledoc from"../img/male doc.jpg";
import girldoc from"../img/girl doc.png";
import doctfemale from"../img/doct female.webp";
import doctor from"../img/doctor.png";
import serviceimg from"../img/service-img.png";
import girldoctors from"../img/girl doctors.jpg";
import endodoc from"../img/endo doc.png";

function Page1() {
  const services = [
    {
      title: "Endocrinology",
      text: "Add Your Heading Text Here  Alternative innovation to ethical network environmental whiteboard",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=300&q=80",
      icon: <FaHeartPulse />,
    },
    {
      title: "Surgery",
      text: "Add Your Heading Text Here  Alternative innovation to ethical network environmental whiteboard",
      image:
        "https://images.unsplash.com/photo-1612277795421-9bc7706a4a41?auto=format&fit=crop&w=300&q=80",
      icon: <FaUserDoctor />,
    },
    {
      title: "Orthopedics",
      text: "Add Your Heading Text Here  Alternative innovation to ethical network environmental whiteboard",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=300&q=80",
      icon: <FaBriefcaseMedical />,
    },
  ];
  const features = [
    {
      icon: <LuCross />,
      title: "Idustry Experience",
      text: "Completely enable covalent function and market positioning infomediarie exceptional apply",
    },
    {
      icon: <LuPill />,
      title: "Medichine Expert",
      text: "Completely enable covalent function and market positioning infomediarie exceptional apply",
    },
    {
      icon: <LuChartColumn />,
      title: "Disease Analysis",
      text: "Completely enable covalent function and market positioning infomediarie exceptional apply",
    },
    {
      icon: <LuChartColumn />,
      title: "Customer Focus",
      text: "Completely enable covalent function and market positioning infomediarie exceptional apply",
    },
  ];


  const cards = [
    {
      id: 1,
      image: serviceimg05,
      tag: "Nurology",
      title: "Nuro Sergery Threat",
    },
    {
      id: 2,
      image: serviceimg05,
      tag: "Surgery",
      title: "Managing Epilepsy",
    },
    {
      id: 3,
      image: aboutthumb,
      tag: "Cardiology",
      title: "Heart Care Solution",
    },
    {
      id: 4,
      image: heartimg,
      tag: "Therapy",
      title: "Patient Recovery Care",
    },
  ];

  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    if (startIndex + 2 < cards.length) {
      setStartIndex(startIndex + 2);
    } else {
      setStartIndex(0);
    }
  };

  const prevSlide = () => {
    if (startIndex - 2 >= 0) {
      setStartIndex(startIndex - 2);
    } else {
      setStartIndex(cards.length - 2);
    }
  };

  const visibleCards = cards.slice(startIndex, startIndex + 2);
  const doctors = [
    {
      id: 1,
      image: serviceimg03,
      name: "Lnez Weeks",
      role: "Surgeon",
    },
    {
      id: 2,
      image: serviceimg03,
      name: "Laura Bentley",
      role: "Hypertantion",
    },
    {
      id: 3,
      image: serviceimg03,
      name: "Lussa Smith",
      role: "Surgeon",
    },
  ];
  const blogs = [
    {
      id: 1,
      image: aboutthumb,
      title: "How to Protect Your Eyes Essential Dermatology",
      category: "UNCATEGORIZED",
      author: "BY - SITEADMIN",
    },
    {
      id: 2,
      image: aboutthumb,
      title: "Effective Strategies for Controlling High Blood",
      category: "UNCATEGORIZED",
      author: "BY - SITEADMIN",
    },
    {
      id: 3,
      image: aboutthumb,
      title: "How to Protect Your Skin Essential Dermatology",
      category: "UNCATEGORIZED",
      author: "BY - SITEADMIN",
    },
  ];
  const logos = [logo1, logo2, logo3, logo2, logo5, logo1];

  
    
  return (
    <>
      <section className="health-hero">
      
        <div className="social-strip">
          <p>FOLLOW US</p>
          <span className="social-line"></span>

          <div className="social-icons">
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaFacebookF /></a>
          </div>
        </div>

     
        <div className="hero-left">
          <p className="hero-mini-title">WISH YOUR HAPPY LIFE!</p>

          <h1 className="hero-title">
            Protect Your <span>Health</span>
            <br />
            and Love Be Happy
          </h1>

          <p className="hero-desc">
            Completely e-enable covalent functionalities and market positioning
            infomediaries. Interactively initiate exceptional
          </p>

          <button className="discover-btn">
            Discover More <FaArrowUpRightFromSquare className="btn-icon" />
          </button>

          <div className="hero-contact-row">
            <div className="hero-contact">
              <img src={girldoctors} alt="support" className="" height={"30px"} />
              <div>
                <p className="call-text">Call Us Anytime</p>
                <h3>+00 123 (456) 890</h3>
              </div>
              <div className="year-box">Since 2008</div>
            </div>


          </div>
        </div>

        <div className="hero-right">
          <div className="grid-bg"></div>

          <div className="green-ring"></div>

          <div className="heart-badge">
            <img src={heartimg} alt="" />
          </div>

          <img src={herothumb} alt="family" className="family-img" />

        </div>

      </section>
      <section className="info-cards-section">
        <div className="info-cards-wrapper">
          {/* Card 1 */}
          <div className="info-card blue-card schedule-card">
            <div className="card-header">
              <h2>Schedule Hours</h2>
              <FaRegClock className="card-top-icon" />
            </div>

            <div className="schedule-list">
              <div className="schedule-row">
                <span>Mon - Thu</span>
                <span>09.00 - 06.00</span>
              </div>

              <div className="schedule-row">
                <span>Saturday</span>
                <span>02.00 - 06.00</span>
              </div>

              <div className="schedule-row sunday-row">
                <span>Sunday</span>
                <span>09.00 - 06.00</span>

              </div>

              <div className="schedule-row no-border">
                <span>Friday</span>
                <span>09.00 - 10.00</span>
              </div>
            </div>
          </div>

         
          <div className="info-card blue-card doctors-card">
            <div className="card-header">
              <h2>Find Doctors</h2>
              <FaUserDoctor className="card-top-icon" />
            </div>

            <div className="doctors-content">
              <div className="doctor-avatars">
                <img src={maledoc} alt="doctor1" />
                <img src={girldoc} alt="doctor2" />
                <img src={doctfemale} alt="doctor3" />
              </div>

              <p className="expert-text">High Expert</p>

              <h3 className="doctor-count">
                180+ <span>Doctors</span>
              </h3>
              <div style={{ display: "flex" }}>
               <button className="card-btn blue-btn">
                  Click Here <FaArrowUpRightFromSquare />
                </button>

                <img src={femaledoc} alt="doctor" className="main-doctor-img" /></div>
            </div>
          </div>

          <div className="info-card green-card appointment-card">
            <div className="card-header">
              <h2>Appointment</h2>
              <FaRegCalendarCheck className="card-top-icon dark-icon" />
            </div>

            <div className="appointment-content">
              <p className="appointment-text">
                Completely enable covalent functionalities infomediaries
                interactively
              </p>

              <div className="appointment-contact">
                <div className="phone-icon-circle">
                  <FaPhone />
                </div>

                <div className="appointment-call-text">
                  <p>Call Us Anytime</p>
                  <h3>+00 123 (456) 890</h3>
                </div>
              </div>

              <button className="card-btn green-btn">
                Click Here <FaArrowUpRightFromSquare />
              </button>

              <div className="bg-circle one"></div>
              <div className="bg-circle two"></div>
            </div>
          </div>
        </div>
        <section className="about-mediket">
          <div className="about-container">
            
            <div className="about-left">
              <p className="about-tag">
                <FaHeart className="tag-icon" /> About Mediket
              </p>

              <h2 className="about-title">
                Delivering Quality Health?s Care for
                <br />
                Generations
              </h2>

              <div className="small-image-box">
                <img src={doctor} alt="medical team" />
              </div>

              <button className="about-btn">
                More About <FaArrowUpRightFromSquare />
              </button>
            </div>

           
            <div className="about-middle">
              <div className="experience-row">
                <div className="experience-circle">25+</div>
                <h3>
                  Years of
                  <br />
                  Experience
                </h3>
              </div>

              <div className="about-para-box">
                <p>
                  Completely e-enable covalent functionalities and market
                  positioning infomediaries initiate exceptional hospital supply
                </p>
              </div>

              <div className="about-points">
                <div className="point-item">
                  <span className="check-circle">
                    <FaCheck />
                  </span>
                  <p>Providing Compassionate Care</p>
                </div>

                <div className="point-item">
                  <span className="check-circle">
                    <FaCheck />
                  </span>
                  <p>Brings Innovation and Care Together</p>
                </div>

                <div className="point-item">
                  <span className="check-circle">
                    <FaCheck />
                  </span>
                  <p>From Prevention to Recovery</p>
                </div>
              </div>

              <div className="director-box">
                <h4>Anjelina Watson</h4>
                <span>Managing Director</span>
              </div>
            </div>

           
            <div className="about-right">
              <img src={aboutthumb} alt="doctor" className="big-doctor-image" />


            </div>
          </div>
        </section>
      </section>
      <section className="services-section">
        <div className="services-wrapper">


          <div className="services-left">
            <p className="service-tag">♡ Service We Provide</p>

            <h1>
              Empowering Your Health
              <br />
              Specialized Service
            </h1>

            <div className="divider"></div>

            <p className="service-desc">
              Completely e-enable covalent functionalities and market positioning
              infomediaries. Interactively initiate exceptional
            </p>

            <button className="all-services-btn">
              All Services <FaArrowUpRightFromSquare />
            </button>

            <div className="doctor-image-box">
              <img src={serviceimg} alt="Doctors"
              />
              <div className="circle circle-one"></div>
              <div className="circle circle-two"></div>
            </div>
          </div>

          <div className="services-right">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-img">
                  <img src={endodoc} alt={service.title} />
                </div>

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <button className="read-more-btn">Read More</button>
                </div>

                <div className="service-icon">{service.icon}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="why-section">
        <div className="why-bg-shape"></div>
        <div className="why-bg-circle"></div>


        <div className="why-container">
          <div className="why-left">
            <p className="why-tag">♥ Why Choose Us</p>

            <h2 className="why-heading">
              Advanced Treatments
              <br />
              Compassionate Care
            </h2>

            <p className="why-desc">
              Completely e-enable covalent functionalities and market positioning
              infomediaries. Interactively initiate exceptional
            </p>

            <div className="why-divider"></div>

            <div className="why-features">
              {features.map((item, index) => (
                <div className="why-feature" key={index}>
                  <div className="why-icon">{item.icon}</div>

                  <div className="why-feature-content">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="why-right-card">
            <div className="top-icon">
              <FaRegStar />
            </div>

            <h3>
              Being Your Journey
              <br />
              with Mediket
            </h3>

            <p>
              Completely enable covalent function positioning infomediarie
            </p>

            <button className="click-btn">
              Click Here <FaArrowUpRightFromSquare />
            </button>

            <div className="card-shape shape-one"></div>
            <div className="card-shape shape-two"></div>
          </div>
        </div>
      </section>
      <section className="service-slider-section">
        <div className="service-slider-container">
          <div className="slider-left">
            <div className="cards-row">
              {visibleCards.map((card) => (
                <div className="service-slide-card" key={card.id}>
                  <img src={card.image} alt={card.title} />
                  <div className="slide-overlay"></div>

                  <div className="slide-content">
                    <span className="slide-tag">{card.tag}</span>
                    <h3>{card.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="slider-right">
            <p className="small-title">♥ Service We Provide</p>

            <h3>
              Empowering Your Health
              <br />
              Specialized Service
            </h3>

            <div className="title-line"></div>

            <ul className="service-points-list">
              <li>
                <FaCheck className="point-icon" />
                Providing Compassionate Care
              </li>
              <li>
                <FaCheck className="point-icon" />
                Brings Innovation and Care Together
              </li>
              <li>
                <FaCheck className="point-icon" />
                From Prevention to Recovery
              </li>
            </ul>

            <div className="arrow-controls">
              <button onClick={prevSlide}>
                <FaArrowLeft />
              </button>
              <button onClick={nextSlide}>
                <FaArrowRight />
              </button>
            </div>

            <div className="patient-stat-box">
              <div className="patient-stat-icon">
                <LuBadgeCheck />
              </div>
              <h3>12+</h3>
              <p>Satisfied Patients</p>
            </div>
          </div>
        </div>
      </section>
      <section className="meet-doctors">
        <div className="meet-circle"></div>
        <div className="meet-shape"></div>

        <div className="meet-container">
          <div className="meet-top">
            <div className="meet-heading">
              <p className="meet-subtitle">♥ Meet Doctors</p>
              <h2>
                Delivering Quality Health?s
                <br />
                Meet Our Doctors
              </h2>
            </div>

            <button className="all-doctors-btn">
              All Doctors <FaArrowUpRightFromSquare />
            </button>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div className="doctor-card" key={doctor.id}>
                <div className="doctor-image-wrap">
                  <img src={doctor.image} alt={doctor.name} />
                </div>

                <h3>{doctor.name}</h3>
                <span className="doctor-role">{doctor.role}</span>

                <div className="doctor-line"></div>

                <div className="doctor-socials">
                  <a href="/"><FaFacebookF /></a>
                  <a href="/"><FaLinkedinIn /></a>
                  <a href="/"><FaBehance /></a>
                  <a href="/"><FaTwitter /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="health-banner">
        <div className="health-banner__overlay"></div>

        <div className="health-banner__left-image">
          <img src={aboutthumb} alt="Doctor" />
        </div>

        <div className="health-banner__content">
          <div className="health-banner__title">
            <h2>
              Delivering Quality Health Care
              <br />
              for Next Generations
            </h2>
          </div>

          <div className="health-banner__rating">
            <div className="health-banner__star">
              <FaRegStar />
            </div>
            <div className="health-banner__rating-number">4</div>
            <div className="health-banner__rating-text">
              <span>Average Rating</span>
              <span>Our Customers</span>
            </div>
          </div>

          <button className="health-banner__button">
            Contact Us <FaArrowUpRightFromSquare />
          </button>
        </div>
      </section>
      <section className="appointment-section">
        <div className="appointment-container">
          <div className="appointment-image-box">
            <img src={herothumb} alt="Appointment" />
          </div>

          <div className="appointment-form-box">
            <p className="appointment-tag">♥ Appointment</p>
            <h2>Get an Appointment</h2>

            <form className="appointment-form">
              <div className="form-grid">
                <div className="input-box">
                  <FaUser className="input-icon" />
                  <input type="text" placeholder="Full Name *" />
                </div>

                <div className="input-box">
                  <FaEnvelope className="input-icon" />
                  <input type="email" placeholder="Email Address *" />
                </div>

                <div className="input-box">
                  <FaPhone className="input-icon" />
                  <input type="text" placeholder="Phone Number" />
                </div>

                <div className="input-box">
                  <FaCalendar className="input-icon" />
                  <input type="text" placeholder="dd-mm-yyyy" />
                </div>

                <div className="input-box select-box">
                  <FaBookmark className="input-icon" />
                  <select>
                    <option>Select Treatments</option>
                    <option>Neurology</option>
                    <option>Cardiology</option>
                    <option>Surgery</option>
                  </select>
                  <FaChevronDown className="dropdown-icon" />
                </div>

                <div className="input-box select-box">
                  <FaUser className="input-icon" />
                  <select>
                    <option>Select Doctor</option>
                    <option>Doctor 1</option>
                    <option>Doctor 2</option>
                    <option>Doctor 3</option>
                  </select>
                  <FaChevronDown className="dropdown-icon" />
                </div>
              </div>

              <label className="checkbox-row">
                <input type="checkbox" />
                <span>I agree to terms and conditions</span>
              </label>

              <button type="submit" className="book-btn">
                Book Appointment <FaArrowUpRightFromSquare />
              </button>
            </form>
          </div>
        </div>
      </section>
      <section className="testimonials-section">
      <div className="testimonial-left-circle"></div>
      <div className="testimonial-top-shape"></div>
      <div className="testimonial-right-shape"></div>

      <div className="testimonials-container">
        <div className="testimonials-left">
          <img src={herothumb} alt="Doctor Family" />

          
        </div>

        <div className="testimonials-right">
          <p className="testimonial-tag">♥ Testimonials</p>

          <h2>
            Trusted Care and Proven
            <br />
            Satisfactions
          </h2>

          <div className="testimonial-card">
            <div className="quote-icon">
              <FaQuoteLeft />
            </div>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar className="empty-star" />
            </div>

            <div className="card-pointer"></div>
          </div>

          <div className="testimonial-user">
            <div className="user-image">
              <img src={aboutthumb} alt="Client" />
            </div>

            <div className="user-info">
              <h3>Title #2</h3>
              <span>Web Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div className="top-scroll-bar">
      <div className="scroll-track">
        <div className="scroll-content">
          <span>ORTHOPEDICS ✱</span>
          <span>DERMATOLOGY ✱</span>
          <span>NEUROLOGY ✱</span>

          
          <span>ORTHOPEDICS ✱</span>
          <span>DERMATOLOGY ✱</span>
          <span>NEUROLOGY ✱</span>
        </div>
      </div>
    </div>
    <section className="latest-blog">
      <div className="latest-blog-container">
        <div className="latest-blog-top">
          <div className="latest-blog-heading">
            <p className="latest-blog-tag">♥ Lates Blog</p>
            <h2>
              Read Our Latest Insights
              <br />
              From Recent Blogs
            </h2>
          </div>

          <button className="view-all-btn">
            View All Blogs <FaArrowUpRightFromSquare />
          </button>
        </div>

        <div className="latest-blog-grid">
          {blogs.map((blog) => (
            <div className="latest-blog-card" key={blog.id}>
              <div className="blog-image-box">
                <img src={herothumb} alt={blog.title} />
              </div>

              <div className="blog-meta">
                <span>{blog.category}</span>
                <span>{blog.author}</span>
              </div>

              <h3>{blog.title}</h3>

              <div className="blog-line"></div>

              <button className="read-more-btn">
                Read More <FaArrowUpRightFromSquare />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="featured-customers">
      <div className="featured-container">
        <p className="featured-tag">♥ Meet Doctors</p>

        <h2>Our Featured Customers</h2>

        <div className="divider-line"></div>

        <div className="logo-row">
          {logos.map((logo, index) => (
            <div className="logo-item" key={index}>
              <img src={logo} alt="logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  
    </>
  );
}

export default Page1;