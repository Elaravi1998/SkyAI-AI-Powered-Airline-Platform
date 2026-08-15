import React from 'react';
import { Container, Card, CardImg, CardBody, CardTitle, CardText } from 'reactstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import Frankfurtimg from '../images/Frankfurt.jpg';
import Torontoimg from '../images/Toronto.jpg';
import Dallasimg from '../images/Dallas.jpeg';
import Detroitimg from '../images/Detroit.jpeg';
import Atlantaimg from '../images/Atlanta.jpeg';
import Londonimg from '../images/London.jpeg';
import Newyorkimg from '../images/Newyork.jpeg'
import Amsterdamimg from '../images/Amsterdam.jpeg';
import Chicagoimg from '../images/Chicago.jpeg';
import { IoIosAirplane } from "react-icons/io";
import { BsCurrencyRupee } from "react-icons/bs";

const SwiperPart = () => {
  return (
    <div>
      <Container>
      <h2>Flight offers roundtrip from Chennai</h2><br/>
      
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200" src={Frankfurtimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Frankfurt</CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />60,578*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%"  height="200" src={Torontoimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Toronto</CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />102,712*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%"  height="" src={Dallasimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Dallas/Fort Worth </CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />79,957*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
          <Card>
                    <CardImg top width="100%"   height="200" src={Detroitimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Detroit</CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />103,528*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200" src={Atlantaimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Atlanta</CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />79,906*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200"  src={Londonimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> London</CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />36,093*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200" src={Newyorkimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Newyork </CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />72,976*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200" src={Amsterdamimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Amsterdam </CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />45,014*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
        <SwiperSlide>
        <Card>
                    <CardImg top width="100%" height="200" src={Chicagoimg} alt="Card image cap" />
                    <CardBody>
                    <CardTitle id='country'> <IoIosAirplane /> Chicago </CardTitle>
                    <CardText id='currency'><sub>from</sub><BsCurrencyRupee />74,143*</CardText>
                    </CardBody>
        </Card>
        </SwiperSlide>
      </Swiper> <br/>
       <p>*The prices incl. all taxes, fees, carrier surcharges may vary and serve as a guide for your selection.</p> 
       <button className='btn btn-warning btn-lg'>More Offers </button><br/><br/>
       <h5>Offset the CO₂ emissions of your flight</h5>
      </Container>
    </div>
  );
}

export default SwiperPart;