import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'reactstrap';
import India1 from '../images/india1.jpeg';
import India2 from '../images/india2.jpeg';
import BreadcrumbNav from './BreadcrumbNav';

const India = () => {
  return (
    <div>

    <BreadcrumbNav customLabel="New India Routes" />
      <Container>
      
      <h1>New flights from Hyderabad and Bengaluru</h1><br/>
<p><b>Introducing new routes from Hyderabad to Frankfurt from January 
2024 and Bengaluru to Munich in November 2023!</b></p><br/>

<p>Buidling on its robust presence in India, these new frequencies 
will cater to your needs with our signature flying experience.</p><br/>

<Row>
            <Col sm={6}>
                 <img src={India1} className="ind1" width="100%" alt="Hydrabad"/><br/><br/>
                 <h4>Hyderabad to Frankfurt 5 x Weekly</h4><br/>

<p>The direct flight from Hyderabad to Frankfurt offers you a plethora of
    different destinations with its morning arrival.<br/><br/>

With our 5 weekly connections, flights to Germany and beyond makes travel seamless. </p><br/>
            <center><Link to='/Bookhyd' className="hyd">
            <button style={{padding:"5px 10px"}}>Book Now</button>
            </Link></center>
            </Col>
           <Col sm={6}>
                <img src={India2} className="ind2" width="100%" alt="Bangalore"/><br/><br/>
                <h4>Bengaluru-Munich 3 x Weekly</h4><br/>

<p>Experience the convenience of seamless travel as you effortlessly
   connect to your next adventure in the world with our direct flight to Munich.<br/><br/>

Unlock the ease of effortless travel with our 3 weekly connections.</p><br/>
<center><Link to='/Bookbang' className="bang">
            <button style={{padding:"5px 10px"}}>Book Now</button>
            </Link></center>


            </Col>
</Row><br/>

</Container>


    </div>
  );
}

export default India;

