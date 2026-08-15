import React from 'react'
import { Container, Row, Col} from 'react-grid-system';
import Trip1 from '../images/trip1.jpeg';
import Trip2 from '../images/trip2.jpeg';
import Trip3 from '../images/trip3.jpeg';
import Trip4 from '../images/trip4.jpeg';
import Location from '../images/Location.jpeg';
import Service from '../images/service.jpeg';
import Seat from '../images/seat.jpeg';
import BreadcrumbNav from './BreadcrumbNav';

const Trip = () => {
  return (
    <div>
      <BreadcrumbNav customLabel="Travel Guidelines Briefing" />
      <Container>
      <h1>Travel briefing – guidelines for your trip</h1><br/><br/>
To make your trip as pleasant as possible, we have put together a travel briefing for you. It serves<br/>
 as a guide, providing everything you need to know at a glance: what is the easiest way to check<br/>
  in? Which entry requirements should you observe for your destination, and what is the best way<br/>
   to prepare your baggage for check-in? You’ll find answers to all travel-related questions here.<br/><br/>
        <hr/><br/><br/>
        <img src={Trip1} className='trip1' width="100%" alt='img01'/><br/><br/>

        <Row>
          <Col sm={3}>
          <h1>Planning and booking your trip</h1>
          </Col>
          <Col sm={3}>
            <h4>Always easily accessible – Travel ID</h4><br/>
            <p>Store your contact details with us so we can contact you about your trip if needed.
               The best way to do this is to register
               for our Travel ID or save your details under My bookings.</p>
          </Col>
          <Col sm={3}>
            <h4>The Lufthansa app – your digital companion</h4><br/>
            <p>Our digital travel companion supports you at every step of 
              your journey: with the Lufthansa app you can check in conveniently, 
              always have your mobile boarding pass to hand and receive personal 
              notifications about your flight direct to your smartphone. </p>
          </Col>
          <Col sm={3}>
            <h4>Entry requirements</h4><br/>
            <p>Find out in good time about the entry requirements for your destination. 
              The authorities in some destination 
              countries may require passengers to register online before their arrival.</p>
          </Col>
        </Row><br/><br/><br/>

        <Row>
        <Col sm={3}>
          
          </Col>
          <Col sm={3}>
             <h4>Rebooking</h4><br/>
             <p>We offer rebooking options on many fares so that you can make your
               travel plans flexible.</p>
          </Col>
          
          <Col sm={3}>
          <h4>Baggage calculator</h4><br/>
             <p>You can check your baggage allowance in just a few steps with our calculator – based on route,
               travel class, and fare.</p>
          </Col>
          <Col sm={3}>
          <h4>Travelling with children</h4><br/>
             <p>Travelling with children
For a successful start to your family holiday, you can make a lot of preparations
 before your trip begins.</p><br/><br/>
          </Col>
         </Row><hr/><br/><br/>
         <img src={Trip2} className='trip2' width="100%" alt='img02'/><br/><br/>
    
      <Row>
            <Col sm={3}>
              <h1>Preparation</h1>
            </Col>
            <Col sm={3}>
              <h4>Online check-in</h4><br/>
              <p>Use our online check-in at home or on the move
                 from 30 hours before departure.</p>
            </Col>
            <Col sm={3}>
            <h4>Preparing your baggage</h4><br/>
              <p>We recommend that you attach an address tag 
                (with your name, mobile phone number and email address)
                 to your carry-on baggage and checked bags. In addition,
                  print out the required number of copies of the following contact form,
                   fill them out, and place them inside your items of baggage.

</p>
            </Col>
            <Col sm={3}>
            <h4>Late-night check-in</h4><br/>
              <p>Take advantage of the opportunity to drop off your baggage 
                at some airports the night before your flight to save valuable
                 time on the day of departure.<br/><br/>

Please also allow enough time to drop off your baggage the night before.</p><br/><br/>
            </Col>
           </Row>

           <Row>
            <Col sm={3}>
              
            </Col>
            <Col sm={3}>
            <h4>Use flight status check</h4><br/>
              <p>Always keep an eye on the latest information about your flight. By entering your flight number,
                 you can get all the information relevant to your flight.</p>
            </Col>
            <Col sm={3}>
              <h4>Faster through security</h4><br/>
              <p>For many flights, you can reserve a security check time slot in advance. 
                Use this opportunity to make your trip enjoyable. You can find out whether 
                your airport offers this service here.</p><br/><br/>
            </Col>
            <Col sm={3}>
              
            </Col><br/><br/>
           </Row><hr/><br/><br/>
           <img src={Trip3} className='trip3' width="100%" alt='img03'/><br/><br/>

           <Row>
            <Col sm={3}>
              <h1>At the airport</h1>
            </Col>
            <Col sm={3}>
              <h4> Airport information</h4><br/>
              <p>Please allow sufficient time, especially if you are checking in baggage
                 or travelling at holiday times. Find out everything you need to know about 
                 our offers and services at the airport as well as how to get to our hubs.</p>
            </Col>
            <Col sm={3}>
            <h4>Baggage check-in</h4><br/>
              <p>In Frankfurt, Munich, Hamburg, Berlin, and Stuttgart, you can use our self-service 
                bag drop kiosks to check in your baggage quickly and conveniently.<br/><br/>

For special baggage, please use the appropriate bulky baggage counter.</p>
            </Col>
            <Col sm={3}>
            <h4>Carry-on baggage</h4><br/>
              <p>Please observe our carry-on baggage regulations and keep you
                 carry-on baggage to the essentials
                 to avoid long waiting times at security.</p>
            </Col>
           </Row>

           <Row>
            <Col sm={3}>

            </Col>
            <Col sm={3}>
            <h4>Lounges</h4><br/>
              <p>You will find up-to-date information about our lounges and their respective locations
                 in our lounge directory.</p><br/><br/>
            </Col>
            <Col sm={3}>
              
            </Col>
            <Col sm={3}>
              
            </Col>
           </Row><hr/><br/><br></br>
           <img src={Trip4} className='trip4' width="100%" alt='img04'/><br/><br/>
           <Row>
            <Col sm={3}>
               <h1>On board</h1>
            </Col>
            <Col sm={3}>
            <h4>Boarding by group</h4><br/>
              <p>Thanks to boarding by group, you will be able to board your aircraft faster and in a
                 more relaxed way. Please only board when your boarding group is called
                  Information on your boarding group can be found on your
                 boarding pass.</p>
            </Col>
            <Col sm={3}>
            <h4>Face masks</h4><br/>
              <p> There is no obligation to wear a mask on any flights to and from Germany.<br/><br/>

The European Union Aviation Safety Agency (EASA) recommends that all passengers
 continue to wear masks at airports and on board the aircraft.</p>
            </Col>
            <Col sm={3}>
              
            </Col>
           </Row><br/><br/><hr/><br/><br/>

           <h1>This might also interest you</h1><br/>

           <Row>
            <Col sm={4}>
            <img src={Location} className='loc' width="100%" alt='beach'/><br/><br/>
            <h4>Offers and destinations</h4><br/>
            <p>Filter according to month, budget, region, and other criteria and find
               attractive offers for our destinations all over the world.</p>
            </Col>
            <Col sm={4}>
            <img src={Service} className='service' width="100%" alt='mobhile'/><br/><br/>
            <h4>Digital services</h4><br/>
            <p>With our digital services, you can take care of the most important things for 
              your upcoming trip before
               you even leave home.</p>
            </Col>
            <Col sm={4}>
            <img src={Seat} className='seat' width="100%" alt='person'/><br/><br/>
            <h4>Extra comfort on board</h4><br/>
            <p>Enjoy more comfort on board, and simply add the adjacent seat to your booking.</p>
            </Col>
           </Row>
           </Container>
    
    </div>
  );
}

export default Trip;
