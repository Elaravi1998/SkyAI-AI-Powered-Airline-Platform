import React, { useState, useRef, useEffect } from 'react';
import { GiCommercialAirplane } from 'react-icons/gi';
import { FaRobot, FaUser, FaPaperPlane, FaTrashAlt, FaCheckCircle } from 'react-icons/fa';
import { aiService } from '../services/aiService';
import './AiAssistantModal.css';

const AiAssistantModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: 'Greetings! I am your official Lufthansa AI Travel & Policy Assistant. Ask me anything about free baggage allowances, flight rebooking policies, refund conditions, or travel documents.',
      sources: []
    }
  ]);

  const bodyRef = useRef(null);

  const quickQuestions = [
    "What is the free baggage allowance?",
    "Can I rebook or change my flight date?",
    "What is the ticket cancellation policy?",
    "What passport & visa docs do I need?",
    "What compensation do I get for flight delays?"
  ];

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (queryText) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await aiService.chat(textToSend);
      const assistantMsg = {
        sender: 'assistant',
        text: res.response || "No answer received from AI policy engine.",
        sources: res.sources || []
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: "I am having trouble retrieving policy information right now. Please verify backend API service connection.",
          sources: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        sender: 'assistant',
        text: 'Chat history cleared. How else can I assist you with Lufthansa policy or travel guidance today?',
        sources: []
      }
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        className="ai-floating-trigger"
        onClick={() => setIsOpen(true)}
        title="Open Lufthansa AI Assistant"
      >
        <GiCommercialAirplane className="trigger-icon" />
        <span className="trigger-text">AI Assistant</span>
        <span className="ai-badge-pulse">RAG 2.0</span>
      </button>

      {/* Modal Overlay Window */}
      {isOpen && (
        <div className="ai-modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="ai-modal-box" onClick={(e) => e.stopPropagation()}>
            
            {/* Executive Header */}
            <div className="ai-modal-header">
              <div className="ai-modal-title">
                <div className="bot-header-avatar">
                  <GiCommercialAirplane style={{ fontSize: '20px', color: '#ffab00' }} />
                </div>
                <div>
                  <div className="ai-header-name">Lufthansa AI Policy Assistant</div>
                  <div className="ai-online-status">
                    <span className="online-dot"></span> 24/7 Active • Powered by RAG AI
                  </div>
                </div>
              </div>

              <div className="ai-header-controls">
                <button 
                  className="ai-clear-btn" 
                  onClick={handleClearChat} 
                  title="Clear Chat History"
                >
                  <FaTrashAlt />
                </button>
                <button className="ai-close-btn" onClick={() => setIsOpen(false)}>
                  &times;
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="ai-modal-body" ref={bodyRef}>
              
              {/* Quick Suggestion Pills */}
              <div className="ai-welcome-card">
                <div className="welcome-header">
                  <FaRobot style={{ color: '#00004d', fontSize: '18px' }} />
                  <span>Popular Lufthansa Policy Queries</span>
                </div>
                <div className="ai-quick-pills">
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      className="ai-pill"
                      onClick={() => handleSend(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages Flow */}
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`ai-msg-row ${
                    msg.sender === 'user' ? 'user-row' : 'assistant-row'
                  }`}
                >
                  <div className="avatar-box">
                    {msg.sender === 'user' ? (
                      <FaUser className="user-icon" />
                    ) : (
                      <FaRobot className="bot-icon" />
                    )}
                  </div>

                  <div className="ai-msg-bubble">
                    <div className="msg-text">{msg.text}</div>

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="ai-sources-tag">
                        <strong>Source Knowledge Base:</strong>
                        <div className="sources-chips-container">
                          {msg.sources.map((src, i) => (
                            <span key={i} className="ai-source-chip">
                              <FaCheckCircle className="me-1 text-success" />
                              {src}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Animation Indicator */}
              {loading && (
                <div className="ai-msg-row assistant-row">
                  <div className="avatar-box">
                    <FaRobot className="bot-icon" />
                  </div>
                  <div className="ai-msg-bubble typing-bubble">
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-text">Querying Lufthansa policy database...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar Footer */}
            <form
              className="ai-modal-footer"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <input
                type="text"
                className="ai-input"
                placeholder="Ask about baggage rules, cancellations, seat fees..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                className="ai-send-btn"
                disabled={loading || !input.trim()}
              >
                <FaPaperPlane className="me-1" /> Send
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAssistantModal;
