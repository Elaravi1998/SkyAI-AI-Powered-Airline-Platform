import React, {useState} from 'react';
import { Container, Row, Col, Button, Modal, ModalHeader, ModalBody, ModalFooter, Form} from 'reactstrap';
import BreadcrumbNav from './BreadcrumbNav';

const Login = (args) => {
    const [modal, setModal] = useState(false);

    const toggle = () => setModal(!modal);
  return (
    <div>
      <BreadcrumbNav customLabel="Login & Travel ID" />
    {/*Jumbotron*/}
    <div class="bg-light mb-4 py-3 py-sm-5">
    <Container>
        <p className='login'>You can log in with your Travel ID or your booking code.</p>
        <Row>
        <Col className='travel' sm={6}>
            <h5 className="log1"> Travel ID</h5> <br/>
            <p style={{fontSize: "18px", color:"#595959"}}> Login using your Travel ID. </p>
            <button style={{padding: "10px 40px", fontSize:"17px", fontWeight:"600"}} className='btn btn-warning btn-lg'>Login</button>
        </Col>  
        <Col className='bookingcode' sm={6}>
            <h5 style={{fontFamily:"Helvetica", fontWeight:"bold", fontSize:"18px"}}>Booking code</h5> <br/>
            <p style={{fontSize: "17px", color:"#595959"}}> Use your six-digit booking code (e.g. ABCD12) and your name. </p>
            
      <Button style={{padding: "10px 40px", border:"solid", fontSize:"17px", fontWeight:"600", color:"black", backgroundColor:"white"}} onClick={toggle}>
        Enter booking code
      </Button>
      <Modal isOpen={modal} toggle={toggle} {...args}>
        <ModalHeader style={{fontFamily:"verdana", fontSize:"20px"}} toggle={toggle}>Booking code</ModalHeader> <br/>
        <ModalBody>
          <Form>
            <input className='bookingcode1' type='text' placeholder='Booking code'/> <br/> <br/> <br/>
            <input className='lastname' type='text' placeholder='Last name'/>
          </Form>
        </ModalBody><br/>
        <ModalFooter>
          <Button className='login1' color='warning' onClick={toggle}>
            Login
          </Button>{' '}
       </ModalFooter>
      </Modal>
        </Col>  
        </Row>
      
    </Container>
    </div>
    </div>
  );
}

export default Login;