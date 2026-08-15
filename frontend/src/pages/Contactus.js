import React, { useState } from 'react';
import { Card, Col, Row, Container, Alert, Button } from 'reactstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Contactus.css';
import BreadcrumbNav from '../components/BreadcrumbNav';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaRobot, 
  FaSearch, 
  FaAngleDown, 
  FaAngleUp, 
  FaPaperPlane,
  FaCheckCircle,
  FaQuestionCircle,
  FaSuitcase,
  FaReceipt,
  FaPassport
} from 'react-icons/fa';
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link } from 'react-router-dom';

const Contactus = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bookingCode: '',
    category: 'Flight Rebooking & Cancellations',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleAccordion = (id) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          bookingCode: '',
          category: 'Flight Rebooking & Cancellations',
          message: ''
        });
      }, 5000);
    }
  };

  const faqData = [
    { question: "What can I do if my baggage hasn't arrived?", link: "/Contactus" },
    { question: "How do I rebook if my flight is canceled or postponed?", link: "/Contactus" },
    { question: "What can I do if I'm affected by flight disruption?", link: "/checkin" },
    { question: "How can I request a name or date change on my ticket?", link: "/Contactus" },
    { question: "Can I bring a stroller, child seat, or sports gear?", link: "/Contactus" },
    { question: "How do I download my official Passenger Receipt?", link: "/Contactus" }
  ];

  return (
    <div className="contact-page-wrapper">
      {/* Dynamic Breadcrumb */}
      <BreadcrumbNav customLabel="Contact Us" />

      {/* Hero Banner Section */}
      <section className="contact-hero-section">
        <Container>
          <div className="contact-hero-content">
            <span className="contact-badge">Lufthansa Customer Care</span>
            <h1 className="contact-title">How Can We Help You Today?</h1>
            <p className="contact-subtitle">
              Get 24/7 support for bookings, flight disruptions, baggage claims, and travel inquiries.
            </p>
            
            {/* Search Input Bar */}
            <div className="contact-search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search help topics (e.g. baggage refund, seat change, cancellation)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button className="search-btn">Search Help</button>
            </div>
          </div>
        </Container>
      </section>

      {/* Direct Contact Cards Row */}
      <Container className="contact-cards-container">
        <Row>
          <Col md={3} sm={6} className="mb-4">
            <div className="info-card">
              <div className="info-card-icon"><FaPhoneAlt /></div>
              <h5>Customer Hotline</h5>
              <p>24/7 Toll-Free Support</p>
              <a href="tel:+18001025838" className="info-card-link">+1 800 102 5838</a>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-4">
            <div className="info-card">
              <div className="info-card-icon"><FaEnvelope /></div>
              <h5>Official Support</h5>
              <p>Email Customer Care</p>
              <a href="mailto:customer.care@lufthansa.com" className="info-card-link">customer.care@lufthansa.com</a>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-4">
            <div className="info-card highlight-card">
              <div className="info-card-icon gold-icon"><FaRobot /></div>
              <h5>AI Travel Assistant</h5>
              <p>Instant Answers 24/7</p>
              <span className="info-card-badge">Click floating icon bottom-right</span>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-4">
            <div className="info-card">
              <div className="info-card-icon"><FaMapMarkerAlt /></div>
              <h5>Global Hubs</h5>
              <p>Frankfurt & Munich Airport</p>
              <span className="info-card-link" style={{ cursor: 'default' }}>Customer Care Hub</span>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Help Topics Accordion Section */}
      <section className="contact-topics-section">
        <Container>
          <div className="section-header">
            <h2>Select Your Support Category</h2>
            <p>Find instant resolutions and guided service options</p>
          </div>

          <Row>
            {/* Column 1 */}
            <Col md={6} className="mb-3">
              <div className="accordion-item-custom">
                <div 
                  className={`accordion-header-custom ${activeAccordion === 1 ? 'open' : ''}`}
                  onClick={() => toggleAccordion(1)}
                >
                  <div className="accordion-title-box">
                    <IoIosArrowRoundForward className="topic-arrow" />
                    <span>Rebooking & Delayed Flights</span>
                  </div>
                  {activeAccordion === 1 ? <FaAngleUp /> : <FaAngleDown />}
                </div>
                {activeAccordion === 1 && (
                  <div className="accordion-body-custom">
                    <ul>
                      <li><Link to="/checkin"><IoIosArrowRoundForward /> Check delayed flight status & passenger rights</Link></li>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Rebook cancelled or postponed flights online</Link></li>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Apply for ticket refund & fare reimbursement</Link></li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="accordion-item-custom">
                <div 
                  className={`accordion-header-custom ${activeAccordion === 2 ? 'open' : ''}`}
                  onClick={() => toggleAccordion(2)}
                >
                  <div className="accordion-title-box">
                    <IoIosArrowRoundForward className="topic-arrow" />
                    <span>Baggage & Personal Items</span>
                  </div>
                  {activeAccordion === 2 ? <FaAngleUp /> : <FaAngleDown />}
                </div>
                {activeAccordion === 2 && (
                  <div className="accordion-body-custom">
                    <ul>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Delayed or missing baggage report</Link></li>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Add sports gear, musical instruments & excess baggage</Link></li>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Free baggage allowance per flight class</Link></li>
                    </ul>
                  </div>
                )}
              </div>
            </Col>

            {/* Column 2 */}
            <Col md={6} className="mb-3">
              <div className="accordion-item-custom">
                <div 
                  className={`accordion-header-custom ${activeAccordion === 3 ? 'open' : ''}`}
                  onClick={() => toggleAccordion(3)}
                >
                  <div className="accordion-title-box">
                    <IoIosArrowRoundForward className="topic-arrow" />
                    <span>Miles & More Account & Status</span>
                  </div>
                  {activeAccordion === 3 ? <FaAngleUp /> : <FaAngleDown />}
                </div>
                {activeAccordion === 3 && (
                  <div className="accordion-body-custom">
                    <ul>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Redeem award miles for flight upgrades</Link></li>
                      <li><Link to="/Login"><IoIosArrowRoundForward /> Manage Travel ID & mileage statements</Link></li>
                      <li><Link to="/Contactus"><IoIosArrowRoundForward /> Miles & More credit card assistance</Link></li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="accordion-item-custom">
                <div 
                  className={`accordion-header-custom ${activeAccordion === 4 ? 'open' : ''}`}
                  onClick={() => toggleAccordion(4)}
                >
                  <div className="accordion-title-box">
                    <IoIosArrowRoundForward className="topic-arrow" />
                    <span>Bookings & Special Care</span>
                  </div>
                  {activeAccordion === 4 ? <FaAngleUp /> : <FaAngleDown />}
                </div>
                {activeAccordion === 4 && (
                  <div className="accordion-body-custom">
                    <ul>
                      <li><Link to="/checkin"><IoIosArrowRoundForward /> Advance seat reservation & meal preferences</Link></li>
                      <li><Link to="/Trip"><IoIosArrowRoundForward /> Special assistance for wheelchair & medical needs</Link></li>
                      <li><Link to="/airportinfo"><IoIosArrowRoundForward /> Lounge access & airport arrival services</Link></li>
                    </ul>
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="faq-section">
        <Container>
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Quick guides for common traveler queries</p>
          </div>

          <Row>
            {faqData.map((faq, idx) => (
              <Col md={6} key={idx} className="mb-3">
                <div className="faq-card">
                  <FaQuestionCircle className="faq-icon" />
                  <div className="faq-content">
                    <h6>{faq.question}</h6>
                    <Link to={faq.link} className="faq-link">
                      View Answer <IoIosArrowRoundForward />
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Contact Form & Feedback Section */}
      <section className="contact-form-section">
        <Container>
          <Row className="align-items-center">
            <Col md={5} className="mb-4">
              <div className="contact-form-info">
                <h3>Send Us a Direct Message</h3>
                <p>Have an inquiry or need assistance with a booking? Submit your request and our support team will respond within 24 hours.</p>

                <div className="contact-bullet">
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>Priority Processing</strong>
                    <p>Include your 6-character booking code for faster resolution.</p>
                  </div>
                </div>

                <div className="contact-bullet">
                  <FaCheckCircle className="bullet-icon" />
                  <div>
                    <strong>24/7 AI Assistance</strong>
                    <p>For urgent flight changes, chat with our instant AI travel assistant.</p>
                  </div>
                </div>
              </div>
            </Col>

            <Col md={7}>
              <Card className="form-card">
                {submitted && (
                  <Alert color="success" className="mb-3">
                    <FaCheckCircle className="me-2" />
                    Thank you! Your message has been received. A Lufthansa support specialist will contact you shortly.
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <label className="form-label">Full Name *</label>
                      <input 
                        type="text" 
                        name="name" 
                        className="form-control-custom" 
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                    <Col md={6} className="mb-3">
                      <label className="form-label">Email Address *</label>
                      <input 
                        type="email" 
                        name="email" 
                        className="form-control-custom" 
                        placeholder="e.g. john@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6} className="mb-3">
                      <label className="form-label">Booking Code / Ticket No. (Optional)</label>
                      <input 
                        type="text" 
                        name="bookingCode" 
                        className="form-control-custom" 
                        placeholder="e.g. LH982X"
                        value={formData.bookingCode}
                        onChange={handleInputChange}
                      />
                    </Col>
                    <Col md={6} className="mb-3">
                      <label className="form-label">Support Category</label>
                      <select 
                        name="category" 
                        className="form-control-custom"
                        value={formData.category}
                        onChange={handleInputChange}
                      >
                        <option>Flight Rebooking & Cancellations</option>
                        <option>Baggage & Missing Items</option>
                        <option>Miles & More Account</option>
                        <option>Refund Request</option>
                        <option>General Feedback</option>
                      </select>
                    </Col>
                  </Row>

                  <div className="mb-3">
                    <label className="form-label">Message / Details *</label>
                    <textarea 
                      name="message" 
                      rows="4" 
                      className="form-control-custom" 
                      placeholder="Describe your request in detail..."
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>

                  <Button type="submit" className="submit-support-btn">
                    <FaPaperPlane className="me-2" /> Send Message
                  </Button>
                </form>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Useful Self-Service Cards */}
      <section className="useful-services-section">
        <Container>
          <div className="section-header">
            <h2>Useful Self-Service Tools</h2>
          </div>

          <Row>
            <Col md={4} className="mb-3">
              <div className="useful-card">
                <FaSuitcase className="useful-card-icon" />
                <h4>Baggage Allowance</h4>
                <p>Calculate your free baggage limits based on route, fare, and travel class.</p>
                <Link to="/Contactus" className="useful-card-btn">Baggage Calculator</Link>
              </div>
            </Col>

            <Col md={4} className="mb-3">
              <div className="useful-card">
                <FaPassport className="useful-card-icon" />
                <h4>Entry Requirements</h4>
                <p>Check visa rules, passport validity, and health guidelines for your destination.</p>
                <Link to="/Trip" className="useful-card-btn">Travel Guidelines</Link>
              </div>
            </Col>

            <Col md={4} className="mb-3">
              <div className="useful-card">
                <FaReceipt className="useful-card-icon" />
                <h4>Passenger Receipts</h4>
                <p>Download official PDF e-ticket receipts and tax invoices for accounting.</p>
                <Link to="/checkin" className="useful-card-btn">Get Passenger Receipt</Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Contactus;