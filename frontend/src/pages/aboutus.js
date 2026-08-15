import React from 'react';
import { Container, Row, Col, Card, CardImg, CardText, CardBody, CardTitle } from 'reactstrap';
import Plane from '../images/Plane.jpg';
import Portrait from '../images/company portrait1.jpg';
import Chart from '../images/chart.png';
import Members from '../images/Members.jpg';
import Keyfigures from '../images/keyfigures.png';
import Segment1 from '../images/Segment1.jpg';
import Segment2 from '../images/Segment2.jpg';
import Segment3 from '../images/Segment3.jpg';
import Fleet1 from '../images/fleet1.png';
import Fleet2 from '../images/fleet2.png';
import Fleet3 from '../images/fleet3.png';
import Fleet4 from '../images/fleet4.png';
import Fleet5 from '../images/fleet5.png';
import Fleet6 from '../images/fleet6.png';
import Fleet7 from '../images/fleet7.png';
import Fleet8 from '../images/fleet8.png';
import Fleet9 from '../images/fleet9.png';
import Fleet10 from '../images/fleet10.png';
import Alliances from '../images/Alliances.png';



import BreadcrumbNav from '../components/BreadcrumbNav';

const Aboutus = () => {
  return (
    
<>
      <BreadcrumbNav customLabel="About Us" />


        <img src={ Plane }  className="Plane img-responsive"    height="550px"      width="100%" alt="bannerimg1"/><br/><br/>
<Container fluid>

        <Row>
        <Container>
            <Row>
            <Col sm={6}>
                <Card>
                    <CardImg top width="100%" src={Portrait} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><h3>COMPANY PORTRAIT</h3></CardTitle>
                    <CardText>The Lufthansa Group is an aviation group with operations worldwide. It plays a leading role in its European home market. With 96,677 employees, the Lufthansa Group generated revenue of EUR 35,442m in the financial year 2023. The Lufthansa Group comprises the Passenger Airlines and Aviation Services segments. Aviation Services comprises the segments Logistics and MRO, as well as Additional Businesses, which in particular include Lufthansa Aviation Training and Lufthansa Systems. An agreement to sell AirPlus was signed in 2023. The Group Functions are also part of this segment.</CardText>
                
                    </CardBody>
                </Card>
            </Col>

            
            <Col sm={6}>
                <Card>
                    <CardImg top width="100%" src={Chart} alt="Card image cap" />
                    <CardBody>
                    <CardTitle className='T1'><h3>KEY FIGURES</h3></CardTitle>
                    <CardText>In the financial year 2023, the Lufthansa Group generated the third-best financial result in its history due to the continued high demand for air travel and another record result at Lufthansa Technik. Revenue increased to 35.4 billion euros (previous year: 30.9 billion euros). Operating profit, measured as Adjusted EBIT, rose to 2.7 billion euros (previous year: 1.5 billion euros). The Adjusted EBIT margin improved accordingly to 7.6 percent (previous year: 4.9 percent). The company more than doubled its net profit to 1.7 billion euros (previous year: 790 million euros). The return on capital employed (Adjusted ROCE) rose by 5.5 percentage points to 13.1 percent (previous year: 7.6 percent). Adjusted ROCE thereby exceeded the 2024 target value of ten percent already one year ahead of time.</CardText>
                
                    </CardBody>
                </Card>
            </Col>
        </Row>
        </Container>
        </Row>
</Container>


    
    
        <img src={Members}      className='Members img-responsive'    
        width="100%" alt='personimg1'/><br/><br/>
        
<Container>
        <h1>WE CHANGE THE WORLD AND THE WORLD CHANGE US.</h1>
</Container>

        
        <img src={Keyfigures}      className='keyfigures   img-responsive'    
        height='650px'      width="100%" alt='img1'/><br/><br/><hr></hr>



	<Container fluid>
	
<h2>BUSSINESS SEGMENTS</h2>
<Row>
        <Col sm={4}>
        <img src={Segment1}      className='Segment1  img-responsive' 
         width='100%'  alt='img1'/><br/><br/>
        <h3>Passenger Airlines</h3>
        </Col>

        <Col sm={4}>
        <img src={Segment2}      className='Segment2   img-responsive'  
        width='100%' alt='img2'/><br/><br/>
        <h3>Logistics</h3>
        </Col>

        <Col sm={4}>
        <img src={Segment3}      className='Segment3   img-responsive' 
        width='100%'  alt='img3'/><br/><br/>
        <h3>Maintenance Repair Overhaul</h3>
                
        <center/>
        </Col>
</Row>
</Container>

<br/><br/>
<hr></hr>



<h1>FLEET</h1>
<Row>

<Col sm={1}></Col>
<Col sm={2}>
<img src={Fleet1}      className='fleet1   img-responsive'   
width='100%' alt='fleet1'/><br/><br/>
<h4>Lufthansa and regional partners</h4>
		</Col> 
<Col sm={2}>
<img src={Fleet2}      className='fleet2   img-responsive'  
 width='100%'  alt='fleet2'/><br/><br/>
<h4>Eurowings</h4>
		</Col>
<Col sm={2}>
<img src={Fleet3}      className='fleet3   img-responsive'  
width='100%' alt='fleet3'/><br/><br/>
<h4>Discover Airlines</h4>
		</Col>
<Col sm={2}>
<img src={Fleet4}      className='fleet4   img-responsive'   
width='100%'  alt='fleet4'/><br/><br/>
<h4>SWISS and Edelweiss Air</h4>
		</Col>
<Col sm={2}>
<img src={Fleet5}      className='fleet5   img-responsive'   
width='90%' alt='fleet5'/><br/><br/>
<h4>Austrian Airlines</h4>
		</Col>
    <Col sm={1}></Col>

</Row>
<br/>
<br/>

<container fluid>
<Row>
        <col sm={1}></col>
        <Col sm={2}>
        <img src={Fleet6}      className='fleet6   img-responsive'  
        width='90%'  alt='fleet6'/><br/><br/>
        <h4>Korean Airlines</h4>
        
		</Col> 
        <Col sm={2}>
        <img src={Fleet7}      className='fleet7   img-responsive'  
        width='90%'  alt='fleet7'/><br/><br/>
        <h4>Arabian Airways</h4>
                        </Col>
        <Col sm={2}>
        <img src={Fleet8}      className='fleet8   img-responsive'  
        width='100%'  alt='fleet8'/><br/><br/>
        <h4>Russian Air</h4>
                        </Col>
        <Col sm={2}>
        <img src={Fleet9}      className='fleet9   img-responsive'  
        width='100%'  alt='fleet9'/><br/><br/>
        <h4>United States Air</h4>
                        </Col>
        <Col sm={2}>
        <img src={Fleet10}      className='fleet10   img-responsive'   
        width='90%' alt='fleet10'/><br/><br/>
        <h4>Germanian Flights</h4>
                        </Col>
        <col sm={1}
></col>
</Row>
</container>
<img src={ Alliances }  className="Alliances img-responsive"    height="550px"      
width="100%" alt="bannerimg1"/><br/><br/>
</>
);
}
export default Aboutus; 


