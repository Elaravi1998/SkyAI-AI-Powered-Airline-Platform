import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbItem, Container } from 'reactstrap';
import { FaHome, FaChevronRight } from 'react-icons/fa';
import './BreadcrumbNav.css';

const ROUTE_LABELS = {
  '/': 'Home',
  '/aboutus': 'About Us',
  '/Contactus': 'Contact Us',
  '/checkin': 'Check-in & Flight Status',
  '/airportinfo': 'Airport Information',
  '/Login': 'Login & Travel ID',
  '/Bookhyd': 'Offers & Destinations - Hyderabad',
  '/Bookbang': 'Offers & Destinations - Bengaluru',
  '/india': 'New India Routes',
  '/Trip': 'Travel Guidelines Briefing',
};

const BreadcrumbNav = ({ customLabel }) => {
  const location = useLocation();
  const currentPath = location.pathname.toLowerCase();
  
  // Find matching key case-insensitively
  const matchedKey = Object.keys(ROUTE_LABELS).find(
    (key) => key.toLowerCase() === currentPath
  );

  const currentPageName = customLabel || ROUTE_LABELS[matchedKey] || 'Page';

  // Do not render breadcrumbs on homepage
  if (currentPath === '/') return null;

  return (
    <div className="breadcrumb-nav-wrapper">
      <Container>
        <Breadcrumb className="custom-breadcrumb-bar">
          <BreadcrumbItem>
            <Link to="/" className="breadcrumb-link home-link">
              <FaHome className="home-icon" /> Home
            </Link>
          </BreadcrumbItem>
          <BreadcrumbItem active className="breadcrumb-active-item">
            <FaChevronRight className="separator-icon" />
            <span>{currentPageName}</span>
          </BreadcrumbItem>
        </Breadcrumb>
      </Container>
    </div>
  );
};

export default BreadcrumbNav;
