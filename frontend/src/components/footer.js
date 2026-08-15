import React from 'react'
import { Container, Row, Col } from 'reactstrap';
import { Link } from 'react-router-dom';
import './footer.css';

const footer = () => {
  return (

    <div class='footer'>
      <Container>
        <Row>
        <Col sm={3}>
            <form>
                <input className='search' type='text' placeholder='Enter search term'/>   
                <span></span>  
            </form>
        </Col>
        <Col sm={3}>       
        </Col>
        <Col sm={3}>       
        </Col>
        <Col sm={3}>
          <p className='F1'>IN-EN</p>       
        </Col>
        </Row><br/><br/>

        <Container>
        <Row className='footer-links'>
        <Col sm={3}>
          <dt>Frequently visited pages</dt>
          <hr></hr>
          <Link to='/Login'> < dl className="R1">View & amend flights</dl> </Link>
          <Link > <dl className="R1">Offers & destinations</dl> </Link>
          <Link> <dl className="R1">Baggage</dl> </Link>
          <Link to='/checkin'> <dl className="R1">Check-in</dl> </Link>
          <Link to='/airportinfo'> <dl className="R1">At the airport</dl> </Link>     
        </Col>
        <Col sm={3}>
        <dt>Customer services</dt>
          <hr></hr>
            <Link> <dl className="R1">Travel ID Account</dl> </Link>
            <Link> <dl className="R1">Miles & More</dl> </Link>
            <Link> <dl className="R1">Help & Contact</dl> </Link>
            <Link> <dl className="R1">Feedback</dl> </Link>
            <Link> <dl className="R1">Newsletter</dl> </Link>        
        </Col>
        <Col sm={3}>
        <dt>Dream Flights Group</dt>
          <hr></hr>
          <Link to='/'> <dl style={{color:"white"}}>Jobs & careers</dl> </Link>
          <Link> <dl className="R1">Aviation Group</dl> </Link>
          <Link> <dl className="R1">Dream Flights Group Airlines</dl> </Link>
          <Link> <dl className="R1">Press</dl> </Link>
          <Link> <dl className="R1">Dream Flights partners</dl> </Link>
        </Col>
        <Col sm={3}>
        <dt>Corporate customers</dt>
          <hr></hr>
          <Link> <dl className="R1">For travel agents</dl> </Link>
          <Link> <dl className="R1">For corporate customers</dl> </Link>
          <Link> <dl className="R1">Corporate bonus programme</dl> </Link>
        </Col>
        <hr/>
        </Row> 
      </Container>
      </Container>
      <Container className='footer-bottom-links'>
        <Row>
          <Col sm={12}>
            <p>&rarr; Imprint  
            &rarr; General Conditions of Carriage
            &rarr; Data Protection 
            &rarr; Passenger rights
            &rarr; Arbitration board
            &rarr; Terms of use
            &rarr; Change cookie settings</p> 
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default footer;