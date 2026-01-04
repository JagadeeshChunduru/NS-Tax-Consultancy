import { useState } from "react";
import gstImg from "../assets/images/gst-registration.jpg"; 
import taxImg from "../assets/images/tax-returns.jpg";
import digitalImg from "../assets/images/digital-signature-tan.jpg";
import accountingImg from "../assets/images/accounting-msme.jpg";
import aadharImg from "../assets/images/aadhar-services.jpeg"; 
import formCEwayImg from "../assets/images/form-c-e-way-bills.jpg";
import fssaiImg from "../assets/images/fssai-license.jpg";

import "./NSTaxPage.css";

const services = [
  [gstImg, "GST Registration & Filings", "Hassle-free GST setup, compliance, and return filing."],
  [taxImg, "Income Tax Returns", "Accurate filing to maximize savings and refunds."],
  [digitalImg, "Digital Signature & TAN", "Secure solutions for filings, certificates, and TDS compliances."],
  [accountingImg, "Accounting & MSME", "From bookkeeping to MSME registration—grow your business smart."],
  [aadharImg, "PAN & Aadhar Services", "Quick PAN corrections, Aadhar-PAN linkage and compliance updates."],
  [formCEwayImg, "FORM-C & E-Way Bills", "Manage all government documentation with timely filing and accuracy."],
  [fssaiImg, "FSSAI License", "Food business compliance made easy with expert FSSAI licensing support."]
];

const faqsData = [
  ["What services do you provide?", "We provide GST, ITR, MSME, Auditing, PF/ESI compliance, and other tax consultancy services."],
  ["How much do your services cost?", "Our charges are affordable and depend on the type of service. Contact us for a free consultation."],
  ["Can you help startups?", "Yes, we provide end-to-end registration and compliance support for startups."],
  ["Do you offer online consultation?", "Yes, we provide both in-person and online consultations for your convenience."],
  ["How long does it take to register GST?", "GST registration usually takes 2-5 working days depending on documents."],
  ["Is my data secure?", "Yes, we maintain strict confidentiality and secure storage of all client data."]
];

function NSTaxPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const handleFaqClick = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleGetAdviceClick = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ns-tax-page">
      {/* Header */}
      <header className="ns-header">
        <div className="container">
          <h1 className="logo">NS Tax Consultancy</h1>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#whyus">Why Us</a>
            <a href="#faqs">FAQs</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="ns-hero">
        <div className="container hero-content">
          <h2>India’s Trusted Tax Consultancy & Advisory</h2>
          <p>Expert GST, ITR, MSME, Audit, and Compliance services designed to make taxes stress-free.</p>
          <button onClick={handleGetAdviceClick} className="btn primary-btn">Get Tax Advice!</button>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="ns-services container">
        <h2>Our Services</h2>
        <div className="services-grid">
          {services.map(([img, title, desc], idx) => (
            <div className="service-card" key={idx}>
              <img src={img} alt={title} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
<section id="process" className="ns-process container">
  <h2>
    How to get <span className="green-text">Tax Consultancy</span> Services?
  </h2>

  <div className="process-steps">
    <div className="step">
      <div className="icon">👤</div>
      <p>Book a Call</p>
    </div>
    <span className="arrow">➡️</span>

    <div className="step">
      <div className="icon">📄</div>
      <p>Explain Query</p>
    </div>
    <span className="arrow">➡️</span>

    <div className="step">
      <div className="icon">💰</div>
      <p>Understand Pricing</p>
    </div>
    <span className="arrow">➡️</span>

    <div className="step">
      <div className="icon">💳</div>
      <p>Pay Fees</p>
    </div>
    <span className="arrow">➡️</span>

    <div className="step">
      <div className="icon">📞</div>
      <p>Get Consultation</p>
    </div>
  </div>

  <button onClick={handleGetAdviceClick} className="btn green-btn">
    Get Tax Advice!
  </button>
</section>

      {/* Why Choose Us */}
      <section id="whyus" className="ns-whyus container">
        <h2>Why <span className="green-text">Choose Us!!</span></h2>
        <div className="choose-us-grid">
          <div className="no-box">
            <h3>Say ‘NO’ to</h3>
            <ul>
              <li>Tax Blunders</li>
              <li>Stress</li>
              <li>Confusion</li>
              <li>Running around CA offices</li>
              <li>Notices from Income Tax Department</li>
              <li>Spending hours figuring out taxes</li>
              <li>Penalties and legal complications</li>
              <li>Errors</li>
            </ul>
          </div>
          <div className="yes-box">
            <h3>Say ‘YES’ to</h3>
            <ul>
              <li>Personalized Experience</li>
              <li>Utilize benefits of Tax Expertise</li>
              <li>End-to-end Solutions</li>
              <li>Saving taxes legally</li>
              <li>Compliance</li>
              <li>Peace of mind</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="ns-faqs container">
        <h2>FAQs</h2>
        <div className="faq-list">
          {faqsData.map(([q, a], idx) => (
            <div className="faq-item" key={idx}>
              <h3 onClick={() => handleFaqClick(idx)}>{q}</h3>
              {activeFaq === idx && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="ns-testimonials container">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-card">
          <p>"NS Tax Consultancy made my GST filing stress-free. Highly recommended!"</p>
          <h4>- Rajesh, Business Owner</h4>
        </div>
        <div className="testimonial-card">
          <p>"Quick, professional, and affordable service. My ITR was filed in no time."</p>
          <h4>- Anjali, Freelancer</h4>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="ns-contact container">
        <h2>Contact Us</h2>
        <p>📞 <a href="https://wa.me/919494139488" class="contact-link" target="_blank">
  94941 39488
</a>
&nbsp; &amp; &nbsp;
<a href="https://wa.me/919392476758" class="contact-link" target="_blank">
  93924 76758
</a></p>
        <p>   nstaxconsultancy78@gmail.com</p>
        <p>📍 Vuyyuru Mandal, Krishna Dt – 521261</p>
      </section>

      {/* Footer */}
      <footer className="ns-footer">
        <div className="container">
          <p>© 2025 NS Tax Consultancy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default NSTaxPage;
