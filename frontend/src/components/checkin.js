import React, { useState } from 'react';
import { Container, Row, Col, Card, CardBody, Input, Button, Alert } from 'reactstrap';
import Checkinimg from '../images/checkinimg.jpg';
import { FaArrowRight } from "react-icons/fa";
import Autocheckin from '../images/autocheckin.jpg';
import Latenightimg from '../images/latenightcheckin.jpg';
import Checkindeadlines from '../images/checkindeadlines.jpg';
import Bagdrop from '../images/bagdropoff.jpg';
import { flightService } from '../services/flightService';
import { aiService } from '../services/aiService';

import BreadcrumbNav from './BreadcrumbNav';

const Checkin = () => {
  const [flightNum, setFlightNum] = useState('');
  const [statusData, setStatusData] = useState(null);
  const [disruptionData, setDisruptionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    if (!flightNum.trim()) {
      setError('Please enter a flight number (e.g. LH753)');
      return;
    }

    setLoading(true);
    setError('');
    setStatusData(null);
    setDisruptionData(null);

    try {
      const statusRes = await flightService.getFlightStatus(flightNum.trim());
      setStatusData(statusRes);

      const alertRes = await aiService.getFlightAlert(flightNum.trim());
      setDisruptionData(alertRes);
    } catch (err) {
      setError('Flight status not found. Try searching for sample flights like LH759 or LH753.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BreadcrumbNav customLabel="Check-in & Flight Status" />


      <Container>
        <h1 style={{ fontFamily: "Helvetica", fontWeight: "bold", color: "#00004d" }}>Check-in & Flight Status</h1>
        <br/>

        {/* Live Flight Status & AI Disruption Assistant Search Widget */}
        <Card className="mb-4 shadow-sm" style={{ border: '2px solid #00004d', borderRadius: '12px', background: '#f8fafc' }}>
          <CardBody>
            <h4 style={{ color: '#00004d', fontWeight: 'bold' }}>🔎 Flight Status & AI Disruption Assistant</h4>
            <p className="text-muted" style={{ fontSize: '14px' }}>
              Enter your flight number to check live status and receive AI travel alerts & connection guidance.
            </p>

            <form onSubmit={handleCheckStatus} className="row g-2 align-items-center">
              <div className="col-auto">
                <Input
                  type="text"
                  placeholder="e.g. LH759 or LH753"
                  value={flightNum}
                  onChange={(e) => setFlightNum(e.target.value)}
                  style={{ minWidth: '240px', fontWeight: 'bold' }}
                />
              </div>
              <div className="col-auto">
                <Button color="primary" type="submit" disabled={loading} style={{ background: '#00004d', border: 'none' }}>
                  {loading ? 'Checking...' : 'Check Status'}
                </Button>
              </div>
            </form>

            {error && <Alert color="warning" className="mt-3">{error}</Alert>}

            {statusData && (
              <div className="mt-4 p-3 bg-white border rounded">
                <h5 style={{ color: '#00004d' }}>Flight Details: {statusData.flight_number}</h5>
                <div className="row mt-2" style={{ fontSize: '15px' }}>
                  <div className="col-md-3"><strong>Route:</strong> {statusData.origin} → {statusData.destination}</div>
                  <div className="col-md-3"><strong>Airline:</strong> {statusData.airline}</div>
                  <div className="col-md-3"><strong>Price:</strong> ₹{Number(statusData.price).toLocaleString('en-IN')}</div>
                  <div className="col-md-3">
                    <strong>Status:</strong>{' '}
                    <span className={`badge ${statusData.status === 'ON_TIME' ? 'bg-success' : 'bg-warning'}`}>
                      {statusData.status}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {disruptionData && (
              <Alert
                color={disruptionData.alert_level || 'info'}
                className="mt-3"
                style={{ borderRadius: '8px' }}
              >
                <h5 className="alert-heading font-weight-bold">🤖 AI Travel Advisory Alert</h5>
                <p className="mb-2">{disruptionData.alert}</p>
                {disruptionData.action_items && disruptionData.action_items.length > 0 && (
                  <div>
                    <strong>Action Items:</strong>
                    <ul className="mb-0 ps-3">
                      {disruptionData.action_items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </Alert>
            )}
          </CardBody>
        </Card>

        <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Use our online check-in at home or on the move</h3> 
        <br/>
        <img src={Checkinimg} className="checkinBanner" width="100%" alt="Checkin banner img"/> 
        <br/> <br/> <br/>
        <p style={{ fontFamily: "Helvetica", fontSize: "17px", fontStyle: "normal" }}>
          Check in conveniently from 30 hours before departure via our website or the Lufthansa app and issue <br/>
          your own boarding pass.
        </p>
        <button style={{ border: "none", backgroundColor: "white", fontWeight: "bold" }}>
          <a href='#!'><FaArrowRight /> More information about online check-in</a>
        </button> 
        <br/><br/> <br/>
      </Container> 

      <Container>
        <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Other check-in services</h3> 
        <br/>
        <Row>
          <Col sm={6}>
            <img src={Autocheckin} className="img-responsive" width="100%" alt="Checkin img"/> <br/><br/>
            <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Automated check-in</h3> <br/>
            <p style={{ fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign: "left" }}>
              With this practical service, your boarding pass will be sent automatically by text or email directly to your mobile phone 23 hours before departure.
            </p>
            <button style={{ border: "none", backgroundColor: "white", fontWeight: "bold" }}>
              <a href='#!'><FaArrowRight /> More information about automated check-in</a>
            </button> 
            <br/><br/> <br/>
          </Col> 
          <Col sm={6}>
            <img src={Latenightimg} className="img-responsive" width="100%" alt="lateCheckin img"/> <br/><br/>
            <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Late-night check-in</h3> <br/>
            <p style={{ fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign: "left" }}>
              Late-night check-in enables you to check in your baggage the evening before your flight, so that you can enjoy a relaxed start to your journey on the day of departure.
            </p>
            <button style={{ border: "none", backgroundColor: "white", fontWeight: "bold" }}>
              <a href='#!'><FaArrowRight /> Learn more about late-night check-in</a>
            </button> 
            <br/><br/> <br/>
          </Col>    
        </Row>
        <br/><br/>
        <Row>
          <Col sm={6}>
            <img src={Checkindeadlines} className="img-responsive" width="100%" alt="Checkin img"/> <br/><br/>
            <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Check-in deadlines</h3> <br/>
            <p style={{ fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign: "left" }}>
              You’ll find all the relevant information about our various check-in services and the check-in deadlines at your airport here.
            </p>
            <button style={{ border: "none", backgroundColor: "white", fontWeight: "bold" }}>
              <a href='#!'><FaArrowRight /> To check-in deadlines</a>
            </button> 
            <br/><br/> <br/>
          </Col> 
          <Col sm={6}>
            <img src={Bagdrop} className="img-responsive" width="100%" alt="lateCheckin img"/> <br/><br/>
            <h3 style={{ fontFamily: "Helvetica", color: "#00004d" }}>Bag drop-off</h3> <br/>
            <p style={{ fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign: "left" }}>
              If you have already obtained your boarding pass on your smartphone, online or at a check-in counter, you have the option of checking in your baggage at a self-service bag drop kiosk.
            </p>
            <button style={{ border: "none", backgroundColor: "white", fontWeight: "bold" }}>
              <a href='#!'><FaArrowRight /> To bag drop-off</a>
            </button> 
            <br/><br/> <br/>
          </Col>    
        </Row>
        <br/><br/>
      </Container>
    </div>
  );
};

export default Checkin;