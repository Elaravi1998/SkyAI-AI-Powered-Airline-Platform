import React from 'react';
import Fleximg from '../images/fleximg.jpeg';
import Bannerform from '../components/Bannerform';
import { Container, Row, Col } from 'reactstrap';
import luf1 from '../images/luf1.jpeg';
import luf2 from '../images/luf2.jpeg';
import { Link } from 'react-router-dom';
import { Card, CardImg, CardText, CardBody, CardTitle } from 'reactstrap';
import Newfavimg from '../images/new fav.jpg';
import Cashmilesimg from '../images/& miles.jpg';
import Benefitsimg from '../images/Benifits.jpg';
import Studentofferimg from '../images/student offer.jpg';
import { FaCar } from "react-icons/fa6";
import { FaPlusCircle } from "react-icons/fa";
import { FaBed } from "react-icons/fa6";
import Swipperpart from '../components/Swipperpart';
import Mastercard from '../images/mastercard.png';
import Visa from '../images/visa.png';
import Uatp from '../images/uatp.jpeg';
import Amersan from '../images/amersan.png';
import Facebook from '../images/facebook.png';
import Youtube from '../images/youtube.png';
import Instagram from '../images/instagram.jpeg';
import Twitter from '../images/twitter..jpeg';

function Home() {
    return(
        <>
        <img src={Fleximg} className="banner" width="100%" alt="Lufthansa Banner"/>
          
        <Bannerform />
 
        <Container>
          <Row>
            <Col sm={6}>
                <Link to='/india' className="ind">
               <img src={luf1} className="luf1" width="100%" alt="lufthansa1"/>
               </Link>
               <div className='text1'> 2 New Destination from India </div>
            <div className='text2'> Banglore and Hyderabed </div>
             
           </Col>
           <Col sm={6}>
            <Link to='/Trip' className="tri">
                <img src={luf2} className="luf2" width="100%" alt="lufthansa2"/>
               </Link>
               <div className='text3'> Travel briefing </div>
          <div className='text4'> A guide for your trip </div>
           </Col>
    
          </Row><br/><br/>
      </Container>
       
      <Container>
        <h2 className='topics'>Discover further topics</h2>
            <Row>
            <Col sm={3}>
                <Card>
                    <CardImg top width="100%" src={Newfavimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'>Yes to new favorites!</CardTitle>
                    <CardText>New moments of pleasure on your long-haul flight in Business Class.</CardText>
                
                    </CardBody>
                </Card>
            </Col>
            
            <Col sm={3}>
                <Card>
                    <CardImg top width="100%" src={Cashmilesimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T2'>Cash & Miles</CardTitle>
                    <CardText>Book dream destinations now, and enjoy a mileage saving of up to 40%. </CardText>
                
                    </CardBody>
                </Card>
            </Col>
            <Col sm={3}>
                <Card>
                    <CardImg top width="100%" src={Benefitsimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T3'>Benefits at Europcar</CardTitle>
                    <CardText>Get up to 20% discount on your car rental with Europcar in April!</CardText>
                
                    </CardBody>
                </Card>
            </Col>
            <Col sm={3}>
                <Card>
                    <CardImg top width="100%" src={Studentofferimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T4'>Student Offer</CardTitle>
                    <CardText>Enjoy free additional check-in baggage and extra savings with our Student fares.</CardText>
                
                    </CardBody>
                </Card>
            </Col>
            </Row>
        </Container> <br/><br/>
        <Container>
        <Row>
            <Col sm={4}>
                <Card id='services'>
                <CardBody>
                    <CardTitle className="rentalcar" tag="h5">
                    <FaCar /> Your rental car
                    </CardTitle>
                    <CardText>
                    As a Lufthansa customer, enjoy exclusive benefits with our partners.
                    </CardText>
                </CardBody>
                 </Card>
            </Col>
            <Col sm={4}>
                <Card id='services'>
                <CardBody>
                    <CardTitle className='Additionalservices' tag="h5">
                    <FaPlusCircle /> Additional services
                    </CardTitle>
                    <CardText>
                    Make your journey even more comfortable with our additional services.
                    </CardText>
                </CardBody>
                 </Card>
            </Col>
            <Col sm={4}>
                <Card id='services'>
                <CardBody>
                    <CardTitle className='Booking.com' tag="h5">
                    <FaBed /> Your hotel from Booking.com
                    </CardTitle>
                    <CardText>
                    Our hotel partners offers you a range of accommodations worldwide at best price.
                    </CardText>
                </CardBody>
                 </Card>
            </Col>
        </Row>            
        </Container> <br/><br/>

        <Swipperpart/><br/>
        <Container>
            <h4><b>compensiad</b></h4><br/>

            <Row>
            
                <Col sm={4}>
                <h5>Payment Option</h5><br/>
                <img src={Mastercard} className="banner" width="35" height='30' alt=""/>{"   "}
                <img src={Visa} className="banner" width="35" height='30' alt=""/>{"   "}
                <img src={Uatp} className="banner" width="35" height='30' alt=""/>{"   "}
                <img src={Amersan} className="banner" width="30" height='25' alt=""/>

                </Col>
                
                <Col sm={4}>
                <h5>Follow us</h5><br/>
                <img src={Facebook} className="banner" width="30" height='25' alt=""/>{"   "}
                <img src={Youtube} className="banner" width="30" height='25' alt=""/>{"   "}
                <img src={Instagram} className="banner" width="30" height='25' alt=""/>{"   "}
                <img src={Twitter} className="" width="30" height='25' alt=""/>
                

                </Col>
                <Col sm={4}>
                    
                </Col>

            </Row>

        </Container><br/><br/>

    
        </>
    );
}
export default Home;