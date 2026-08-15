import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Modal, ModalHeader, ModalBody, ModalFooter, Button, Alert } from 'reactstrap';
import { 
  FaPlaneDeparture, 
  FaPlaneArrival, 
  FaCalendarAlt, 
  FaUser, 
  FaSearch, 
  FaRobot, 
  FaCheckCircle, 
  FaStar, 
  FaSpinner, 
  FaInfoCircle,
  FaTicketAlt,
  FaEdit,
  FaTrash
} from 'react-icons/fa';
import { flightService } from '../services/flightService';
import { bookingService } from '../services/bookingService';
import { aiService } from '../services/aiService';
import './Bannerform.css';

const Bannerform = () => {
  // Navigation Mode Tab: 'search' or 'manage'
  const [activeFormTab, setActiveFormTab] = useState('search');

  // Search State
  const [airports, setAirports] = useState([]);
  const [tripType, setTripType] = useState('roundTrip');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [flightClass, setFlightClass] = useState('Economy');
  const [preference] = useState('best_overall');
  const [passengers, setPassengers] = useState('1 Adult');

  const [searchResults, setSearchResults] = useState(null);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchFilterUsed, setSearchFilterUsed] = useState({ origin: '', destination: '' });

  // CREATE Booking Modal State
  const [selectedFlightToBook, setSelectedFlightToBook] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingFormData, setBookingFormData] = useState({
    user_email: '',
    first_name: '',
    last_name: '',
    passenger_count: 1
  });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [createdBookingResult, setCreatedBookingResult] = useState(null);
  const [bookingSuccessModalOpen, setBookingSuccessModalOpen] = useState(false);

  // READ, UPDATE, DELETE Manage Reservations State
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupRef, setLookupRef] = useState('');
  const [userBookings, setUserBookings] = useState([]);
  const [manageLoading, setManageLoading] = useState(false);
  const [manageError, setManageError] = useState('');
  const [manageSuccessMsg, setManageSuccessMsg] = useState('');

  // Edit Modal State
  const [editingBooking, setEditingBooking] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    passenger_count: 1,
    status: 'CONFIRMED',
    user_email: ''
  });
  const [editSubmitting, setEditSubmitting] = useState(false);

  const resultsRef = useRef(null);
  const manageRef = useRef(null);

  useEffect(() => {
    flightService.getAirports()
      .then((res) => {
        if (res.results) setAirports(res.results);
        else if (Array.isArray(res)) setAirports(res);
      })
      .catch(() => {
        setAirports([
          { code: 'HYD', city: 'Hyderabad' },
          { code: 'BLR', city: 'Bengaluru' },
          { code: 'MAA', city: 'Chennai' },
          { code: 'FRA', city: 'Frankfurt' },
          { code: 'MUC', city: 'Munich' },
          { code: 'AMS', city: 'Amsterdam' },
          { code: 'DEL', city: 'Delhi' },
          { code: 'BOM', city: 'Mumbai' },
          { code: 'JFK', city: 'New York' },
          { code: 'LHR', city: 'London' }
        ]);
      });

    // Auto-fetch default bookings list on mount
    fetchUserBookings();
  }, []);

  // --- READ BOOKINGS ---
  const fetchUserBookings = async (searchEmail = '', searchRef = '') => {
    setManageLoading(true);
    setManageError('');
    try {
      if (searchRef) {
        const lookupRes = await bookingService.lookupBooking(searchRef, searchEmail);
        if (lookupRes && !lookupRes.error) {
          setUserBookings([lookupRes]);
        } else {
          setUserBookings([]);
          setManageError('No reservation found matching reference code.');
        }
      } else {
        const res = await bookingService.getBookings(searchEmail);
        const list = res.results || res || [];
        setUserBookings(list);
        if (list.length === 0 && searchEmail) {
          setManageError(`No bookings found for ${searchEmail}`);
        }
      }
    } catch (err) {
      setManageError('Failed to fetch bookings from server.');
    } finally {
      setManageLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);
    setSearchFilterUsed({ origin, destination });

    try {
      let flightsRes = await flightService.searchFlights({ origin, destination, flight_class: flightClass });
      let flightsList = flightsRes.results || flightsRes || [];

      if (flightsList.length === 0) {
        const allFlightsRes = await flightService.searchFlights({});
        flightsList = allFlightsRes.results || allFlightsRes || [];
      }

      setSearchResults(flightsList);

      const aiRes = await aiService.getRecommendation(origin, destination, preference);
      setAiRecommendation(aiRes);

    } catch (err) {
      console.error("Flight search error:", err);
    } finally {
      setLoading(false);
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  // --- CREATE BOOKING ---
  const openBookModal = (flight) => {
    setSelectedFlightToBook(flight);
    setBookingModalOpen(true);
  };

  const handleCreateBookingSubmit = async (e) => {
    e.preventDefault();
    if (!bookingFormData.user_email || !selectedFlightToBook) return;

    setBookingSubmitting(true);
    try {
      const passengerNum = parseInt(bookingFormData.passenger_count, 10) || 1;
      const calculatedTotal = Number(selectedFlightToBook.price) * passengerNum;

      const payload = {
        user_email: bookingFormData.user_email,
        flight: selectedFlightToBook.id,
        passenger_count: passengerNum,
        total_price: calculatedTotal,
        status: 'CONFIRMED'
      };

      const createdRes = await bookingService.createBooking(payload);
      setCreatedBookingResult(createdRes);
      setBookingModalOpen(false);
      setBookingSuccessModalOpen(true);

      // Refresh list in Manage tab
      fetchUserBookings();

      // Reset form
      setBookingFormData({
        user_email: '',
        first_name: '',
        last_name: '',
        passenger_count: 1
      });
    } catch (err) {
      alert("Failed to create booking. Please check field inputs and backend connection.");
    } finally {
      setBookingSubmitting(false);
    }
  };

  // --- UPDATE BOOKING ---
  const openEditModal = (booking) => {
    setEditingBooking(booking);
    setEditFormData({
      passenger_count: booking.passenger_count || 1,
      status: booking.status || 'CONFIRMED',
      user_email: booking.user_email || ''
    });
    setEditModalOpen(true);
  };

  const handleUpdateBookingSubmit = async (e) => {
    e.preventDefault();
    if (!editingBooking) return;

    setEditSubmitting(true);
    try {
      const passengerNum = parseInt(editFormData.passenger_count, 10) || 1;
      const unitPrice = editingBooking.flight_details ? Number(editingBooking.flight_details.price) : (Number(editingBooking.total_price) / (editingBooking.passenger_count || 1));
      const updatedTotal = unitPrice * passengerNum;

      const payload = {
        user_email: editFormData.user_email,
        flight: editingBooking.flight,
        passenger_count: passengerNum,
        total_price: updatedTotal,
        status: editFormData.status
      };

      await bookingService.updateBooking(editingBooking.id, payload);
      setEditModalOpen(false);
      setManageSuccessMsg(`Booking ${editingBooking.booking_reference} updated successfully!`);
      setTimeout(() => setManageSuccessMsg(''), 4000);

      fetchUserBookings(lookupEmail, lookupRef);
    } catch (err) {
      alert("Failed to update booking. Please verify network connection.");
    } finally {
      setEditSubmitting(false);
    }
  };

  // --- DELETE BOOKING ---
  const handleDeleteBooking = async (bookingId, reference) => {
    if (window.confirm(`Are you sure you want to cancel & delete reservation ${reference}?`)) {
      try {
        await bookingService.deleteBooking(bookingId);
        setManageSuccessMsg(`Reservation ${reference} has been cancelled.`);
        setTimeout(() => setManageSuccessMsg(''), 4000);
        fetchUserBookings(lookupEmail, lookupRef);
      } catch (err) {
        alert("Failed to delete booking.");
      }
    }
  };

  return (
    <div className="banner-form-wrapper">
      <Container>
        <div className="flight-search-card">
          
          {/* Main Form Mode Selector Tabs */}
          <div className="form-main-tabs">
            <button
              type="button"
              className={`main-tab-btn ${activeFormTab === 'search' ? 'active' : ''}`}
              onClick={() => setActiveFormTab('search')}
            >
              <FaSearch className="me-2" /> Search & Book Flights
            </button>

            <button
              type="button"
              className={`main-tab-btn ${activeFormTab === 'manage' ? 'active' : ''}`}
              onClick={() => {
                setActiveFormTab('manage');
                fetchUserBookings();
              }}
            >
              <FaTicketAlt className="me-2" /> Manage Reservations
            </button>
          </div>

          {/* TAB 1: SEARCH & BOOK FLIGHTS */}
          {activeFormTab === 'search' && (
            <>
              {/* Trip Type Tabs */}
              <div className="trip-type-tabs">
                <button
                  type="button"
                  className={`trip-tab-btn ${tripType === 'roundTrip' ? 'active' : ''}`}
                  onClick={() => setTripType('roundTrip')}
                >
                  Round Trip
                </button>
                <button
                  type="button"
                  className={`trip-tab-btn ${tripType === 'oneWay' ? 'active' : ''}`}
                  onClick={() => setTripType('oneWay')}
                >
                  One Way
                </button>
                <button
                  type="button"
                  className={`trip-tab-btn ${tripType === 'multiCity' ? 'active' : ''}`}
                  onClick={() => setTripType('multiCity')}
                >
                  Multi-City
                </button>
              </div>

              {/* Flight Search Form */}
              <form onSubmit={handleSearch} className="search-form-body">
                {/* Row 1: Origin, Destination, Departure Date, Return/Arrival Date */}
                <Row className="g-3">
                  {/* Origin */}
                  <Col lg={3} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">From (Origin)</label>
                      <div className="field-input-box">
                        <FaPlaneDeparture className="field-icon" />
                        <select
                          className="field-select"
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                        >
                          <option value="">Select Departure Airport</option>
                          {airports.map((a) => (
                            <option key={a.code} value={a.code}>
                              {a.city} ({a.code})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </Col>

                  {/* Destination */}
                  <Col lg={3} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">To (Destination)</label>
                      <div className="field-input-box">
                        <FaPlaneArrival className="field-icon" />
                        <select
                          className="field-select"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        >
                          <option value="">Select Arrival Airport</option>
                          {airports.map((a) => (
                            <option key={a.code} value={a.code}>
                              {a.city} ({a.code})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </Col>

                  {/* Departure Date */}
                  <Col lg={3} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">Departure Date</label>
                      <div className="field-input-box">
                        <FaCalendarAlt className="field-icon" />
                        <input
                          type="date"
                          className="field-input"
                          value={departureDate}
                          onChange={(e) => setDepartureDate(e.target.value)}
                        />
                      </div>
                    </div>
                  </Col>

                  {/* Return / Arrival Date */}
                  <Col lg={3} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">
                        {tripType === 'roundTrip' ? 'Return / Arrival Date' : 'Arrival Date (Optional)'}
                      </label>
                      <div className="field-input-box">
                        <FaCalendarAlt className="field-icon" />
                        <input
                          type="date"
                          className="field-input"
                          value={returnDate}
                          disabled={tripType === 'oneWay'}
                          onChange={(e) => setReturnDate(e.target.value)}
                        />
                      </div>
                    </div>
                  </Col>
                </Row>

                {/* Row 2: Travel Class & AI Preference, Passengers, Search CTA */}
                <Row className="g-3 mt-1">
                  <Col lg={4} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">Travel Class & AI Priority</label>
                      <div className="field-input-box">
                        <FaUser className="field-icon" />
                        <select
                          className="field-select"
                          value={flightClass}
                          onChange={(e) => setFlightClass(e.target.value)}
                        >
                          <option value="Economy">Economy Class</option>
                          <option value="Premium Economy">Premium Economy</option>
                          <option value="Business">Business Class</option>
                          <option value="First">First Class</option>
                        </select>
                      </div>
                    </div>
                  </Col>

                  <Col lg={4} md={6}>
                    <div className="form-field-group">
                      <label className="field-label">Passengers</label>
                      <select
                        className="field-select-wide"
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                      >
                        <option value="1 Adult">1 Adult</option>
                        <option value="2 Adults">2 Adults</option>
                        <option value="1 Adult, 1 Child">1 Adult, 1 Child</option>
                        <option value="Family (2+2)">Family (2 Adults, 2 Children)</option>
                      </select>
                    </div>
                  </Col>

                  <Col lg={4} md={12} className="d-flex align-items-end">
                    <button type="submit" className="search-btn-cta" disabled={loading}>
                      {loading ? (
                        <>
                          <FaSpinner className="spinner-icon" style={{ animation: 'spin 1s linear infinite' }} /> Searching...
                        </>
                      ) : (
                        <>
                          <FaSearch /> Search Flights
                        </>
                      )}
                    </button>
                  </Col>
                </Row>
              </form>

              {/* Scroll Anchor */}
              <div ref={resultsRef} />

              {/* Loading Indicator */}
              {loading && (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#00004d' }}>
                  <FaSpinner className="spinner-icon" style={{ fontSize: '32px', animation: 'spin 1s linear infinite', color: '#ffab00' }} />
                  <h6 style={{ marginTop: '12px', fontWeight: '700' }}>Searching available flights & consulting AI Travel Recommendation Engine...</h6>
                </div>
              )}

              {/* AI Recommendation Result Card */}
              {hasSearched && !loading && aiRecommendation && aiRecommendation.recommended_flight && (
                <div className="ai-recommend-card">
                  <div className="ai-recommend-header">
                    <h4 className="ai-title">
                      <FaRobot style={{ color: '#00004d', fontSize: '24px' }} />
                      AI Recommended Flight ({aiRecommendation.recommended_flight.origin} → {aiRecommendation.recommended_flight.destination})
                    </h4>
                    <div className="ai-score-badge">
                      <FaStar style={{ marginRight: '4px' }} />
                      AI Score: {aiRecommendation.score}/100
                    </div>
                  </div>

                  <Row className="align-items-center">
                    <Col md={4}>
                      <div className="ai-flight-info-box">
                        <h5 className="ai-flight-number">
                          {aiRecommendation.recommended_flight.airline} {aiRecommendation.recommended_flight.flight_number}
                        </h5>
                        <div style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>
                          Status: <strong style={{ color: '#16a34a' }}>{aiRecommendation.recommended_flight.status}</strong>
                        </div>
                      </div>
                    </Col>

                    <Col md={4}>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#00004d' }}>
                        Flight Details
                      </div>
                      <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>
                        Stops: <strong>{aiRecommendation.recommended_flight.stops === 0 ? 'Direct Non-Stop' : `${aiRecommendation.recommended_flight.stops} Stop`}</strong>
                        <br />
                        Duration: <strong>{aiRecommendation.recommended_flight.duration_minutes} mins</strong>
                        <br />
                        Fare: <strong style={{ color: '#16a34a', fontWeight: '800' }}>₹{Number(aiRecommendation.recommended_flight.price).toLocaleString('en-IN')}</strong>
                      </div>
                    </Col>

                    <Col md={4} className="text-end">
                      <Button 
                        color="success" 
                        className="book-now-btn"
                        onClick={() => openBookModal(aiRecommendation.recommended_flight)}
                      >
                        <FaTicketAlt className="me-2" /> Book AI Choice
                      </Button>
                    </Col>
                  </Row>
                </div>
              )}

              {/* Search Results Table */}
              {hasSearched && !loading && searchResults && (
                <div className="results-container">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h5 style={{ color: '#00004d', fontWeight: '800', margin: 0 }}>
                      Available Flights ({searchResults.length})
                    </h5>
                    {searchFilterUsed.origin && searchFilterUsed.destination && (
                      <span style={{ fontSize: '13px', color: '#475569', fontWeight: '600', background: '#e2e8f0', padding: '4px 12px', borderRadius: '12px' }}>
                        Route: {searchFilterUsed.origin} → {searchFilterUsed.destination}
                      </span>
                    )}
                  </div>

                  {searchResults.length === 0 ? (
                    <div style={{ padding: '20px', textAlign: 'center', color: '#64748b', background: '#f8fafc', borderRadius: '12px' }}>
                      <FaInfoCircle style={{ fontSize: '24px', color: '#3b82f6', marginBottom: '8px' }} />
                      <p style={{ margin: 0, fontWeight: '600' }}>No flights found matching criteria. Select origin/destination or view available flights.</p>
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="results-table">
                        <thead>
                          <tr>
                            <th>Flight</th>
                            <th>Route</th>
                            <th>Class</th>
                            <th>Duration</th>
                            <th>Status</th>
                            <th>Price</th>
                            <th>Book Flight</th>
                          </tr>
                        </thead>
                        <tbody>
                          {searchResults.map((f) => (
                            <tr key={f.id || f.flight_number}>
                              <td>
                                <strong>{f.flight_number}</strong>
                                <div style={{ fontSize: '12px', color: '#64748b' }}>{f.airline}</div>
                              </td>
                              <td>{f.origin} → {f.destination}</td>
                              <td>{f.flight_class || flightClass}</td>
                              <td>{f.duration_minutes} mins</td>
                              <td>
                                <span
                                  className="badge"
                                  style={{
                                    background: f.status === 'ON_TIME' ? '#dcfce7' : '#fef9c3',
                                    color: f.status === 'ON_TIME' ? '#15803d' : '#a16207',
                                    padding: '6px 12px',
                                    borderRadius: '20px',
                                    fontWeight: '700'
                                  }}
                                >
                                  {f.status}
                                </span>
                              </td>
                              <td style={{ color: '#16a34a', fontWeight: '800', fontSize: '16px' }}>
                                ₹{Number(f.price).toLocaleString('en-IN')}
                              </td>
                              <td>
                                <Button
                                  size="sm"
                                  className="action-book-btn"
                                  onClick={() => openBookModal(f)}
                                >
                                  Book Flight
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* TAB 2: MANAGE RESERVATIONS */}
          {activeFormTab === 'manage' && (
            <div className="manage-reservations-wrapper" ref={manageRef}>
              <div className="manage-search-header">
                <h4 style={{ color: '#00004d', fontWeight: '800' }}>
                  <FaTicketAlt className="me-2" style={{ color: '#ffab00' }} />
                  Manage Existing Reservations
                </h4>
                <p style={{ color: '#64748b', fontSize: '14px' }}>
                  Look up active bookings, modify passenger details, or cancel your reservation.
                </p>
              </div>

              {/* Lookup Form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchUserBookings(lookupEmail, lookupRef);
                }}
                className="lookup-filter-box"
              >
                <Row className="g-3">
                  <Col md={5}>
                    <label className="field-label">User Email Address</label>
                    <input 
                      type="email" 
                      className="field-input-custom" 
                      placeholder="e.g. traveler@lufthansa.com"
                      value={lookupEmail}
                      onChange={(e) => setLookupEmail(e.target.value)}
                    />
                  </Col>
                  <Col md={4}>
                    <label className="field-label">Booking Reference Code</label>
                    <input 
                      type="text" 
                      className="field-input-custom" 
                      placeholder="e.g. LH-A1B2C3"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value)}
                    />
                  </Col>
                  <Col md={3} className="d-flex align-items-end">
                    <Button type="submit" className="lookup-btn" disabled={manageLoading}>
                      {manageLoading ? <FaSpinner className="spin-icon" /> : <FaSearch className="me-2" />} 
                      Find Bookings
                    </Button>
                  </Col>
                </Row>
              </form>

              {/* Status Notifications */}
              {manageSuccessMsg && <Alert color="success" className="mt-3">{manageSuccessMsg}</Alert>}
              {manageError && <Alert color="warning" className="mt-3">{manageError}</Alert>}

              {/* Bookings Card List */}
              <div className="bookings-grid mt-4">
                {manageLoading ? (
                  <div className="text-center py-4">
                    <FaSpinner className="spinner-icon" style={{ fontSize: '28px', color: '#ffab00' }} />
                    <p style={{ marginTop: '8px', color: '#00004d', fontWeight: '700' }}>Fetching reservations...</p>
                  </div>
                ) : userBookings.length === 0 ? (
                  <div className="empty-bookings-box">
                    <FaInfoCircle style={{ fontSize: '32px', color: '#94a3b8', marginBottom: '8px' }} />
                    <h5>No Active Reservations Found</h5>
                    <p>Enter an email or booking reference above to search, or create a new booking using the "Search & Book Flights" tab.</p>
                  </div>
                ) : (
                  <Row>
                    {userBookings.map((b) => (
                      <Col md={6} key={b.id} className="mb-3">
                        <div className="booking-item-card">
                          <div className="booking-card-top">
                            <div>
                              <span className="ref-badge">{b.booking_reference}</span>
                              <div className="user-email-text">{b.user_email}</div>
                            </div>
                            <span className={`status-pill ${b.status === 'CONFIRMED' ? 'confirmed' : 'cancelled'}`}>
                              {b.status}
                            </span>
                          </div>

                          <div className="booking-card-middle">
                            {b.flight_details ? (
                              <>
                                <h6 style={{ color: '#00004d', fontWeight: '800', margin: 0 }}>
                                  {b.flight_details.airline} ({b.flight_details.flight_number})
                                </h6>
                                <p style={{ fontSize: '13px', color: '#475569', margin: '2px 0 6px 0' }}>
                                  Route: <strong>{b.flight_details.origin} → {b.flight_details.destination}</strong>
                                </p>
                              </>
                            ) : (
                              <h6 style={{ color: '#00004d' }}>Flight ID #{b.flight}</h6>
                            )}

                            <div className="booking-meta-row">
                              <span>Passengers: <strong>{b.passenger_count}</strong></span>
                              <span>Total Fare: <strong style={{ color: '#16a34a' }}>₹{Number(b.total_price).toLocaleString('en-IN')}</strong></span>
                            </div>
                          </div>

                          <div className="booking-card-actions">
                            <Button 
                              size="sm" 
                              color="primary" 
                              className="btn-edit-action"
                              onClick={() => openEditModal(b)}
                            >
                              <FaEdit className="me-1" /> Edit Booking
                            </Button>
                            <Button 
                              size="sm" 
                              color="danger" 
                              className="btn-delete-action"
                              onClick={() => handleDeleteBooking(b.id, b.booking_reference)}
                            >
                              <FaTrash className="me-1" /> Cancel Booking
                            </Button>
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                )}
              </div>
            </div>
          )}
        </div>
      </Container>

      {/* CREATE BOOKING MODAL */}
      <Modal isOpen={bookingModalOpen} toggle={() => setBookingModalOpen(!bookingModalOpen)} centered>
        <ModalHeader toggle={() => setBookingModalOpen(false)} style={{ background: '#00004d', color: '#fff' }}>
          ✈️ Confirm Lufthansa Flight Booking
        </ModalHeader>
        <form onSubmit={handleCreateBookingSubmit}>
          <ModalBody style={{ padding: '24px' }}>
            {selectedFlightToBook && (
              <div className="modal-flight-summary">
                <h6>Flight: {selectedFlightToBook.airline} {selectedFlightToBook.flight_number}</h6>
                <p>Route: <strong>{selectedFlightToBook.origin} → {selectedFlightToBook.destination}</strong></p>
                <p>Base Fare: <strong>₹{Number(selectedFlightToBook.price).toLocaleString('en-IN')}</strong> per passenger</p>
              </div>
            )}

            <div className="mb-3">
              <label className="form-label">Passenger Email Address *</label>
              <input 
                type="email" 
                className="form-control-custom"
                placeholder="e.g. traveler@lufthansa.com"
                value={bookingFormData.user_email}
                onChange={(e) => setBookingFormData({ ...bookingFormData, user_email: e.target.value })}
                required
              />
            </div>

            <Row>
              <Col md={6} className="mb-3">
                <label className="form-label">First Name</label>
                <input 
                  type="text" 
                  className="form-control-custom"
                  placeholder="e.g. John"
                  value={bookingFormData.first_name}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, first_name: e.target.value })}
                />
              </Col>
              <Col md={6} className="mb-3">
                <label className="form-label">Last Name</label>
                <input 
                  type="text" 
                  className="form-control-custom"
                  placeholder="e.g. Doe"
                  value={bookingFormData.last_name}
                  onChange={(e) => setBookingFormData({ ...bookingFormData, last_name: e.target.value })}
                />
              </Col>
            </Row>

            <div className="mb-3">
              <label className="form-label">Number of Passengers</label>
              <select 
                className="form-control-custom"
                value={bookingFormData.passenger_count}
                onChange={(e) => setBookingFormData({ ...bookingFormData, passenger_count: e.target.value })}
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
              </select>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={() => setBookingModalOpen(false)}>Cancel</Button>
            <Button type="submit" color="success" style={{ background: '#16a34a', border: 'none' }} disabled={bookingSubmitting}>
              {bookingSubmitting ? 'Creating Booking...' : 'Confirm Booking'}
            </Button>
          </ModalFooter>
        </form>
      </Modal>

      {/* CREATE SUCCESS MODAL */}
      <Modal isOpen={bookingSuccessModalOpen} toggle={() => setBookingSuccessModalOpen(!bookingSuccessModalOpen)} centered>
        <ModalHeader toggle={() => setBookingSuccessModalOpen(false)} style={{ background: '#16a34a', color: '#fff' }}>
          <FaCheckCircle className="me-2" /> Booking Confirmed!
        </ModalHeader>
        <ModalBody style={{ padding: '24px', textAlign: 'center' }}>
          {createdBookingResult && (
            <div>
              <h4 style={{ color: '#00004d', fontWeight: '800' }}>Reservation {createdBookingResult.booking_reference}</h4>
              <p style={{ color: '#64748b' }}>Your flight booking has been confirmed.</p>
              
              <div className="p-3 bg-light rounded text-start my-3" style={{ border: '1px solid #cbd5e1' }}>
                <p className="mb-1"><strong>Email:</strong> {createdBookingResult.user_email}</p>
                <p className="mb-1"><strong>Passengers:</strong> {createdBookingResult.passenger_count}</p>
                <p className="mb-1"><strong>Total Paid:</strong> ₹{Number(createdBookingResult.total_price).toLocaleString('en-IN')}</p>
                <p className="mb-0"><strong>Status:</strong> <span className="text-success font-weight-bold">{createdBookingResult.status}</span></p>
              </div>
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={() => setBookingSuccessModalOpen(false)} style={{ background: '#00004d' }}>
            Close & View Bookings
          </Button>
        </ModalFooter>
      </Modal>

      {/* EDIT BOOKING MODAL */}
      <Modal isOpen={editModalOpen} toggle={() => setEditModalOpen(!editModalOpen)} centered>
        <ModalHeader toggle={() => setEditModalOpen(false)} style={{ background: '#00004d', color: '#fff' }}>
          ✏️ Edit Reservation {editingBooking && editingBooking.booking_reference}
        </ModalHeader>
        <form onSubmit={handleUpdateBookingSubmit}>
          <ModalBody style={{ padding: '24px' }}>
            <div className="mb-3">
              <label className="form-label">User Email Address</label>
              <input 
                type="email" 
                className="form-control-custom"
                value={editFormData.user_email}
                onChange={(e) => setEditFormData({ ...editFormData, user_email: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Passenger Count</label>
              <select 
                className="form-control-custom"
                value={editFormData.passenger_count}
                onChange={(e) => setEditFormData({ ...editFormData, passenger_count: e.target.value })}
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Booking Status</label>
              <select 
                className="form-control-custom"
                value={editFormData.status}
                onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
              >
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="PENDING">PENDING</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={() => setEditModalOpen(false)}>Close</Button>
            <Button type="submit" color="primary" style={{ background: '#00004d' }} disabled={editSubmitting}>
              {editSubmitting ? 'Updating...' : 'Save Changes'}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
};

export default Bannerform;