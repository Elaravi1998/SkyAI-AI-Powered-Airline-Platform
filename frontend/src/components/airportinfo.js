import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import { FaArrowRight } from "react-icons/fa";
import Frankfurtairport from '../images/frankfurtairport.jpg';
import Munichairport from '../images/munichairport.jpg';
import Berlinairport from '../images/berlinairport.jpg';
import Dusseldorfairport from '../images/dusseldorfairport.jpg';
import Viennaairport from '../images/viennaairport.jpg';
import Zurichairport from '../images/zurichairport.jpg';
import Servicesatairport from '../images/services at airport.jpg';
import Lounge from '../images/Lounges.jpg';

import BreadcrumbNav from './BreadcrumbNav';

const airportinfo = () => {
  return (
    <div>
      <BreadcrumbNav customLabel="Airport Information" />
    <Container>
    <h1 style={{fontFamily: "Helvetica", fontWeight: "bold", color: "#00004d"}}>Airport information</h1><br/><br/>
    <p style={{fontFamily: "Helvetica", fontSize: "17px", fontStyle: "normal"}}>Discover the special services at the six Lufthansa hubs in Germany, Austria and Switzerland, as well as<br/>
     at the other Lufthansa departure and arrival airports worldwide.</p> <br/> <br/>
     <Row>
     <Col sm={6}>
        <img src={Frankfurtairport} className="img-responsive" width="100%"  alt="Frankfurt airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Services at Frankfurt Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>With approximately 64 million passengers a year, Frankfurt Airport is one of the three largest airports in Europe. Find out about arrival options, the Lufthansa terminal, Lufthansa services and regular events at the largest of Lufthansa’s six hubs.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight /> Lufthansa at Frankfurt Airport</a> </button> <br/><br/> <br/>
    </Col>
    <Col sm={6}>
        <img src={Munichairport} className="img-responsive" width="100%"  alt="Munich airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Services at Munich Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Munich Airport, with approximately 39 million passengers a year, is Germany’s second largest airport. The service at the airport is correspondingly diverse. Find out about arrival options, the exclusive Lufthansa terminal and our special Lufthansa services.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight /> Lufthansa at Munich Airport</a> </button> <br/><br/> <br/>
    </Col> 
     </Row> <br/><br/>
     <Row>
     <Col sm={3}>
        <img src={Berlinairport} className="img-responsive" width="100%"  alt="berlin airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Berlin Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Get information about the services at Berlin Brandenburg Airport.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight />Lufthansa at Berlin Brandenburg Airport </a> </button> <br/><br/> <br/>
    </Col>  
    <Col sm={3}>
        <img src={Dusseldorfairport} className="img-responsive" width="100%"  alt="dusseldorf airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Dusseldorf Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Find out more about the Lufthansa terminal as well as other services at Dusseldorf Airport.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight />Lufthansa at Dusseldorf Airport </a> </button> <br/><br/> <br/>
    </Col> 
    <Col sm={3}>
        <img src={Viennaairport} className="img-responsive" width="100%"  alt="vienna airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Vienna Airport </h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Find out about our local services at one of the world’s fastest transfer airports.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight />Lufthansa at Vienna Airport</a> </button> <br/><br/> <br/>
    </Col> 
    <Col sm={3}>
        <img src={Zurichairport} className="img-responsive" width="100%"  alt="zurich airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Zurich Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Find information about Lufthansa at Terminal 1 and services at Zurich Airport.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight />Lufthansa at Zurich Airport </a> </button> <br/><br/> <br/>
    </Col>  
    </Row>
    <hr/><br/><br/>
    <Row>
    <Col sm={6}>
        <img src={Servicesatairport} className="img-responsive" width="100%"  alt="Services at airport"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Services at the airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Find out about the location, arrival and parking options, conference rooms, shopping opportunities and accessibility, as well as other airport facilities and services before you even set out on your trip.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight /> Services at the airport</a> </button> <br/><br/> <br/>
    </Col>
    <Col sm={6}>
        <img src={Lounge} className="img-responsive" width="100%"  alt="Lounge"/> <br/><br/>
        <h3 style={{fontFamily: "Helvetica", color: "#00004d"}}>Services at Munich Airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>Passengers can get away from all the airport bustle and enjoy our excellent services not only in the First Class Lounge, but also in the Senator and Business Lounges. Discover the types of lounges, the services and all locations worldwide in the respective airports.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight /> To the lounges</a> </button> <br/><br/> <br/>
    </Col> 
    </Row><br/><br/>
    </Container>
    <div class="bg-light mb-4 py-3 py-sm-5">
        <Container>
        <h3 style={{fontFamily: "Verdana", color: "#00004d"}}>Buying a ticket, help and assistance at the airport</h3> <br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>At the Lufthansa hubs in Germany, Austria and Switzerland, as well as at other selected Lufthansa <br/>departure and destination airports worldwide, the staff members of our local Lufthansa service<br/> counters will be happy to help you. You can buy tickets and additional services (such as upgrades or <br/> excess baggage) from them.</p><br/><br/>
        <h6 style={{fontFamily:"Helvetica", color:"#00004d", fontWeight:"bold", fontSize:"18px"}}>Payment options at the airport</h6><br/>
        <p style={{fontFamily: "Helvetica", fontSize: "16px", fontStyle: "normal", textAlign:"left"}}>To ensure your payments are processed quickly and efficiently, we are gradually phasing out cash as a <br/> means of payment at our airports.</p>
        <button style={{border:"none", backgroundColor:"white", fontWeight:"bold"}}><a href='#!'><FaArrowRight /> Payment options at the airport</a> </button> <br/><br/> <br/>
        </Container>
    </div>
    </div>
  );
}

export default airportinfo;