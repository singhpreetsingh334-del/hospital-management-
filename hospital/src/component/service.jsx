import React from "react";
import "../css/service.css";
import aboutthumb from "../img/about_thumb.jpg";
import doctor from"../img/doctor.png";
import {FaHeart,FaCheck,FaStar}from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import maledoc from "../img/male doc.jpg";
import { useState } from "react";

const servicesData = [
  {
    title: "Endocrinology",
    img: "https://img.freepik.com/free-photo/patient-dentist_23-2148981323.jpg",
  },
  {
    title: "Surgery",
    img: "https://img.freepik.com/free-photo/doctor-operation_23-2148962522.jpg",
  },
  {
    title: "Orthopedics",
    img: "https://img.freepik.com/free-photo/doctor-patient_23-2148981333.jpg",
  },
  {
    title: "Hematology",
    img: "https://img.freepik.com/free-photo/medical-lab_23-2148981321.jpg",
  },
];const data = [1, 2, 3, 4];
const testimonialsData = [
  {
    id: 1,
    text: "On behalf of my family, I would like my brother during time at your hospital. Your kindness and professionalism services you provide to both patients and support you provided",
    name: "Charles S. Espinoza",
    role: "Trusted Vein Specialist",
    image: maledoc,
  },
  {
    id: 2,
    text: "On behalf of my family, I would like my brother during time at your hospital. Your kindness and professionalism services you provide to both patients and support you provided",
    name: "Charles S. Espinoza",
    role: "Trusted Vein Specialist",
    image: maledoc,
  },
  {
    id: 3,
    text: "On behalf of my family, I would like my brother during time at your hospital. Your kindness and professionalism services you provide to both patients and support you provided",
    name: "Charles S. Espinoza",
    role: "Trusted Vein Specialist",
    image: maledoc,
  },
  {
    id: 4,
    text: "On behalf of my family, I would like my brother during time at your hospital. Your kindness and professionalism services you provide to both patients and support you provided",
    name: "Charles S. Espinoza",
    role: "Trusted Vein Specialist",
    image: maledoc,
  },
];

const Services = () => {
  const [yearly, setYearly] = useState(false);

  const plans = [
    { name: "Basic Plan", price: yearly ? 0 : 0 },
    { name: "Basic Plan", price: yearly ? 470 : 39 },
    { name: "Premium Plan", price: yearly ? 390 : 39 },
  ];
  return (
     <div>
      
      <div className="banner">
        <h1>All Services</h1>
        <p>Home &gt;&gt; All Services</p>
      </div>

    
      <div className="services-container">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.img} alt="" />
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>
                Add Your Heading Text Here. Alternative innovation to ethical
                network.
              </p>
              <button>Read More</button>
            </div>
          </div>
        ))}
      </div>

     
      <section className="about-mediket">
        <div className="about-container">
          
          <div className="about-left">
            <p className="about-tag">
              <FaHeart className="tag-icon" /> About Mediket
            </p>

            <h2 className="about-title">
              Delivering Quality Health Care for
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
                Years of <br /> Experience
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
                <span className="check-circle"><FaCheck /></span>
                <p>Providing Compassionate Care</p>
              </div>

              <div className="point-item">
                <span className="check-circle"><FaCheck /></span>
                <p>Brings Innovation and Care Together</p>
              </div>

              <div className="point-item">
                <span className="check-circle"><FaCheck /></span>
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
   <section className="testimonials-section">
      <div className="testimonials-top">
        <div className="testimonials-image-box">
          <img src={aboutthumb} alt="testimonial" className="main-testimonial-img" />
        </div>

        <div className="testimonials-heading">
          <p className="section-tag">
            <FaCheck className="tag-icon" />
            Testimonials
          </p>

          <h2>
            Trusted Care and Proven
            <br />
            Satisfactions
          </h2>

          <div className="rating-box">
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <span>Overall Rating 4.9 / 6269 reviews</span>
          </div>
        </div>
      </div>

      <div className="testimonials-slider">
        {testimonialsData.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <p className="testimonial-text">{item.text}</p>

            <div className="testimonial-line"></div>

            <div className="testimonial-user">
              <img src={item.image} alt={item.name} className="user-img" />
              <div>
                <h4>{item.name}</h4>
                <p>{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    <section className="pricing">
      <div className="container">

        
        <p className="tag">💙 Pricing Plan</p>
        <h2>
          Choose the Plan That Matches <br /> Your Best Spending
        </h2>

 
        <div className="toggle">
          <span>Left Click</span>

          <div
            className={`switch ${yearly ? "active" : ""}`}
            onClick={() => setYearly(!yearly)}
          >
            <div className="circle"></div>
          </div>

          <span>Right Click</span>
        </div>

        
        <div className="pricing-cards">
          {plans.map((plan, index) => (
            <div className="card" key={index}>
              <p className="small">Growth Package</p>
              <h3>{plan.name}</h3>

              <h1>
                ${plan.price}.00 <span>/Month</span>
              </h1>

              <hr />

              <ul>
                <li>✔ 24/7 Support at Any Time</li>
                <li>✔ Orientation for Business</li>
                <li>✔ Unlimited project</li>
                <li>✔ 100+ HTML UI Elements</li>
                <li>✔ WooCommerce Builder</li>
                <li>✔ Updates for 6 Month</li>
              </ul>

              <button>Choose Plan</button>
            </div>
          ))}
        </div>

      </div>
    </section>
    
    </div>
    
  );
};

export default Services;