
import React, {useState} from 'react';
import { Container, Row, Col, Card, CardImg, CardText, CardBody, CardTitle, Button, Modal, ModalBody } from 'reactstrap';
import Hydform from './Hydform';
import Banimg1 from '../images/banimg1.jpg';
import Banimg2 from '../images/banimg2.jpg';
import Banimg3 from '../images/banimg3.jpg';
import Banimg4 from '../images/banimg4.jpg';
import Banimg5 from '../images/banimg5.jpg';
import Banimg6 from '../images/banimg6.jpg';
import Banimg7 from '../images/banimg7.jpg';
import Banimg8 from '../images/banimg8.jpg';
import Banimg9 from '../images/banimg9.jpg';
import Banimg10 from '../images/banimg10.jpg';
import Banimg11 from '../images/banimg11.jpg';
import Banimg12 from '../images/banimg12.jpg';
import Hydimg12 from '../images/Hydimg12.jpeg';
import Hydimg13 from '../images/Hydimg13.jpeg';
import Hydimg14 from '../images/Hydimg14.jpeg';
import Hydimg15 from '../images/Hydimg15.jpeg';
import Hydimg16 from '../images/Hydimg16.jpeg';
import { PiExcludeSquareDuotone } from "react-icons/pi";
import BreadcrumbNav from './BreadcrumbNav';

const Bookbang = (args) => {
    const [modal, setModal] = useState(false);

    const toggle = () => setModal(!modal);
  return (
    <div>
      <BreadcrumbNav customLabel="Offers & Destinations - Bengaluru" />
        <Container>
        <h1 style={{fontFamily:"Helvetica", color:"#00004d", fontSize:"40px", fontWeight:"bolder"}}>Offers & destinations from Bengaluru</h1>
        </Container> <br/>
        <div class="bg-light mb-4 py-3 py-sm-5"> 
      <Hydform/>
      <Container id="bookhyd"><br/><br/>
        
      Sort by <select style={{border:"hidden", borderBottom:"solid"}}>
        <option>Price</option>
        <option>Alphabet</option>
      </select>
      <br/><br/>
                <Row >
              
            <Col sm={3}>
                <Card>
                    <CardImg  src={Banimg1} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>Manchester,GB</b></CardTitle>
                    <CardText>United Kingdom</CardText>
                
                    </CardBody>
                </Card>
                </Col>
                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg2} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>Glasgow</b></CardTitle>
                    <CardText>United Kingdom</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg3} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>Edinburg</b></CardTitle>
                    <CardText>United kingdom</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg4} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>London</b></CardTitle>
                    <CardText>United Kingdom</CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                
                </Row><br/><br/>

                <Row>

            <Col sm={3}>
                <Card>
                    <CardImg  src={Banimg5} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Birmingam,GB</b></CardTitle>
                    <CardText>United Kingdom</CardText>
                
                    </CardBody>
                </Card>
                </Col>
                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg6} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Luxembourg</b></CardTitle>
                    <CardText>Luxembourg</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg7} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>Sibiu</b></CardTitle>
                    <CardText>Romania</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg8} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Tallin</b></CardTitle>
                    <CardText>Estolnia</CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                
                </Row><br/><br/>

                <Row>
                   <Col sm={3}>
                 <Card>
                    <CardImg  src={Banimg9} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Dublin</b></CardTitle>
                    <CardText>Ireland</CardText>
                
                    </CardBody>
                </Card>
                </Col>
                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg10} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Bologna</b></CardTitle>
                    <CardText>Itali</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg11} width="100%" alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><b>Wroclow</b></CardTitle>
                    <CardText>Poland</CardText>
                
                    </CardBody>
                    </Card>
                </Col>

                <Col sm={3}>
                    <Card>
                    <CardImg  src={Banimg12} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Poznan</b></CardTitle>
                    <CardText>poland</CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                </Row> <br/><br/>
                <center><button className='btn btn-lg' style={{color:"#00004d", border:"solid", borderColor:"#00004d", padding:"5px 20px", borderRadius:"8px"}}>Load more offers</button></center> <br/>    
                 <p style={{fontSize:"12px"}}>*The prices incl. all taxes, fees, carrier surcharges may vary and serve as a guide for your selection.</p>   
                 <Button style={{border:"none"}} onClick={toggle}>
                 <PiExcludeSquareDuotone /> Conditions
                </Button>
      <Modal isOpen={modal} toggle={toggle}>
        
        <ModalBody style={{padding:"30px"}}>
          <h2>General Conditions</h2><br/>
          <p>The prices displayed may vary and should serve as a guide for your selected journey.
             The prices apply to round or one way trips according to your selection. 
             The end price is subject to change depending on the selected payment option. 
             Seats are limited and may not be available on all days/flights. 
             The fare might only be available during a special travel time and might not be available 
             during holidays or other peak seasons. Fares include applicable fees, taxes and airport charges.
              Baggage might not be included in the end price. Additional baggage fees may apply. 
              The fare might not be refundable or changeable. Minimum stay/maximum stay and/or advanced 
              purchase might apply.</p>
            </ModalBody>
            </Modal>
            </Container><br/><br/>
            </div>

            <div class="bg-light mb-4 py-3 py-sm-5"> 
            <Container fluid >
                <Row id="hydgrid">
                    <Col sm={1}>

                    </Col>
                    <Col sm={5}>
                        <h1>Up to 20% discount at Europcar</h1>
                        <p>Take advantage of special offers at Europcar in April.
                            Depending on the rental country, you will receive up to 
                             20% discount on your rental car.</p>
                    </Col>
                    <Col sm={5}>
                            <img src={Hydimg12} width="100%" alt=""/>
                    </Col>
                    <Col sm={1}>

                    </Col>
                    </Row>
            </Container><br/><br/>
            </div>

        <Container >
            <Row>
            <Col sm={4}>
                    <Card>
                    <CardImg  src={Hydimg13} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Travel ID</b></CardTitle>
                    <CardText>Unlimited access to the Lufthansa Group airlines and Miles & More</CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                <Col sm={4}>
                    <Card>
                    <CardImg  src={Hydimg14} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Entry Regulations</b></CardTitle>
                    <CardText>The Current regulations for your destination can be found here
                        after entering your departure and arrivalairports.
                    </CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                <Col sm={4}>
                    <Card>
                    <CardImg  src={Hydimg15} width="100%" alt="" />
                    <CardBody>
                    <CardTitle className='T1'><b>Digital Services</b></CardTitle>
                    <CardText>Take care of the most important things for your trip before
                        you even leave home.
                    </CardText>
                
                    </CardBody>
                    </Card>
                </Col>
                 </Row><br/><br/>
                 <h2>Discover and book flight offers to destinations all around the globe</h2><br/>
                 <p>Be inspired by our destinations around the world, by distant lands and exotic landscapes, 
                    by ancient cultures and modern megacities. Take our great-value flights from continent to continent,
                     from the northern to the southern hemisphere, from the polar night to the tropical rainforest.
                      Whether you’re looking to make a holiday dream come true or travelling to a business appointment 
                      far away, you’ll find great-value flight offers at lufthansa.com that will get you to your
                       destination safely and feeling relaxed. Use our best-price search to ensure you always find
                        the lowest fare for your favourite destinations: simply enter your departure and arrival
                         airports as well as your desired travel time. The search results will show you when and how 
                         you can book especially low-cost 
                    flights to your desired destination.</p><br/><br/>
                    <h1>Book quickly, fly in comfort</h1><br/>
                    <p>We provide helpful assistance during booking, when checking in and on board
                         to ensure that you reach your destination with as little stress as possible:
                          use the Lufthansa app to search for a great-value flight and to book it directly on your
                           smartphone or tablet. You can also check in via the app or on your computer to avoid queues
                            at the airport. An electronic boarding pass turns your mobile phone into a ticket for one of
                             our aircraft. The types of aircraft you’ll fly on depend on the destination.<br/><br/>

We’re sure you’ll be appreciative of the excellent
 entertainment that we offer especially on our long-hau
 l flights: our screen entertainment includes current films, popular TV series and thrilling
  documentaries. You can also play little video games or listen to your favourite music on the
   entertainment consoles. If you want to surf the internet using your smartphone, tablet or laptop,
    that’s possible even high above the clouds thanks to our FlyNet service. We also ensure you’re
     well catered for on board: enjoy delicious meals and an extensive range of alcoholic and
      non-alcoholic drinks during your flight. Even if the flight you booked at lufthansa.com takes
       you to the other 
side of the world, you’ll arrive there feeling relaxed and rested.</p>
        </Container><br/><br/>

        <div class="bg-light mb-4 py-3 py-sm-5"> 
        <Container fluid>
            <Row id="hydgrid1">
                <Col sm={1}>

                </Col>
                <Col sm={5}>
                    <img src={Hydimg16} width='100%' alt=""/>
                </Col>
                <Col sm={5}>
                    <h2>Discover Lufthansa Insights</h2><br/><br/>
                    <p>Enjoy quality stories, specially selected and created by our editorial
                         team to give you all you need to know about your next destination.
                          Lufthansa Insights features in-the-knowguides, tips, portraits, portraits, essays,
                           and much more. To find out more and discover the stories for 
                        yourself, simply visit Lufthansa Insights via the link below.</p>
                </Col>
                <Col sm={1}>

                </Col>
            </Row> <br/><br/>
        </Container>
       </div>
    </div>
  );
}

export default Bookbang;