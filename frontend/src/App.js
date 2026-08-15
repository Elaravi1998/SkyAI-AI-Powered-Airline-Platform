import React from 'react';
import Navbar from './components/navbar';
import { Routes, Route } from "react-router-dom";
import Homepage from './pages/home';
import About from './pages/aboutus';
import Contact from './pages/Contactus';
import './App.css';
import India from './components/india';
import Trip from './components/Trip';
import Bookhyd from './components/Bookhyd';
import Bookbang from './components/Bookbang';
import Footer from './components/footer';
import Login from './components/Login';
import Airport from './components/airportinfo';
import Checkin from './components/checkin';
import AiAssistantModal from './components/AiAssistantModal';

function App(){
  return(
    <>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/aboutus" element={<About/>}/>
      <Route path="/india" element={<India/>}/> 
      <Route path="/Trip" element={<Trip/>}/>
      <Route path='/Bookhyd' element={<Bookhyd/>}/>
      <Route path='/Bookbang' element={<Bookbang/>}/>  
      <Route path='/Contactus' element={<Contact/>}/> 
      <Route path='/Login' element={<Login/>}/> 
      <Route path='/airportinfo' element={<Airport/>}/>
      <Route path='/checkin' element={<Checkin/>}/>
      </Routes>
      <Footer/>
      <AiAssistantModal />
    </>
  );
}
export default App;