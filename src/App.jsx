import React, { useState, useRef, useCallback } from 'react';
import RobotGuide from './components/RobotGuide';
import SpeechBubble from './components/SpeechBubble';
import JournalCard from './components/JournalCard';
import HandDrawnArrow from './components/HandDrawnArrow';
import heroImage from './assets/hero.png';
import './App.css';

const ROLES = [
  'Reactive',
  'Assistive',
  'Proactive',
  'Exploratory',
  'Stabilized',
  'Navigational',
  'Groundbreaker',
];

const TIPS = [
  "Every great explorer has a name worth remembering!",
  "Your X handle connects you to the network...",
  "Discord is where explorers gather around the campfire.",
  "Choose your designation wisely — it defines your mission.",
];

function App() {
  const [currentSection, setCurrentSection] = useState('hero'); // hero, generator, success
  const [formData, setFormData] = useState({
    name: '',
    xUsername: '',
    discordUsername: '',
    role: '',
    badge: 'Content Creator',
    profileImage: null,
  });
  const [currentTip, setCurrentTip] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const generatorRef = useRef(null);

  const handleStartGenerator = useCallback(() => {
    setCurrentSection('generator');
    setTimeout(() => {
      generatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, []);

  const handleInputChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    // Update tip based on which field is being edited
    const tipMap = { name: 0, xUsername: 1, discordUsername: 2, role: 3 };
    if (tipMap[field] !== undefined) {
      setCurrentTip(tipMap[field]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim()) {
      setShowSuccess(true);
    }
  };

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        profileImage: URL.createObjectURL(e.target.files[0])
      }));
    }
  };

  const handleReset = () => {
    setShowSuccess(false);
    setFormData({ name: '', xUsername: '', discordUsername: '', role: '', badge: 'Content Creator', profileImage: null });
    setCurrentSection('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Background Doodles */}
      <PageDoodles />



      {/* === HERO SECTION === */}
      <section className="hero" id="hero">
        <div className="hero__container">
          <div className="hero__robot">
            <img src={heroImage} alt="PrismaX Robot" className="hero__image" />
          </div>
          <div className="hero__content">
            <p className="hero__subtitle">PrismaX Explorer Journal</p>
            <h1 className="hero__title">
              Document Your <span>Explorer</span> Journey
            </h1>
            <p className="hero__greeting">
              "Explorer, ready to create your journal record? I'll guide you through the registration process."
            </p>
            <button
              className="hero__cta"
              onClick={handleStartGenerator}
              id="cta-create-card"
            >
              <span>Create My Card</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M 4 10 L 14 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M 10 5 L 15 10 L 10 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </button>
          </div>
        </div>

        {/* Hero decorative element */}
        <div className="hero__decoration">
          <svg width="400" height="20" viewBox="0 0 400 20" fill="none">
            <path d="M 0 10 C 40 5, 80 15, 120 10 C 160 5, 200 15, 240 10 C 280 5, 320 15, 360 10 C 380 7, 400 10, 400 10" stroke="#A97142" strokeWidth="1" opacity="0.4" />
            <circle cx="200" cy="10" r="3" fill="#D4A24C" opacity="0.4" />
            <circle cx="0" cy="10" r="2" fill="#A97142" opacity="0.3" />
            <circle cx="400" cy="10" r="2" fill="#A97142" opacity="0.3" />
          </svg>
        </div>
      </section>

      {/* === GENERATOR SECTION === */}
      {(currentSection === 'generator' || currentSection === 'success') && (
        <section className="generator" id="generator" ref={generatorRef}>
          <div className="generator__container">
            <div className="generator__header">
              <p className="generator__section-label">Field Station</p>
              <h2 className="generator__section-title">Explorer Card Generator</h2>
            </div>

            <div className="generator__layout">
              {/* Form Area */}
              <div className="generator__form-area animate-slide-left">
                <div className="generator__form-with-robot">
                  {/* Robot beside form */}
                  <div className="generator__robot-guide">
                    <img src={heroImage} alt="PrismaX Robot" className="generator__robot-image" />
                    <SpeechBubble direction="right">
                      {TIPS[currentTip]}
                    </SpeechBubble>
                  </div>

                  <form className="generator__form" onSubmit={handleSubmit} id="explorer-form">
                    <div className="form-group">
                      <label className="form-label" htmlFor="explorer-name">CONTRIBUTING AUTHOR NAME</label>
                      <input
                        className="form-input"
                        type="text"
                        id="explorer-name"
                        placeholder="Enter your name..."
                        value={formData.name}
                        onChange={handleInputChange('name')}
                        onFocus={() => setCurrentTip(0)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="role-select">CONTRIBUTOR ROLE</label>
                      <select
                        className="form-select"
                        id="role-select"
                        value={formData.role}
                        onChange={handleInputChange('role')}
                        onFocus={() => setCurrentTip(3)}
                      >
                        <option value="">Select your role...</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="x-username">USERNAME</label>
                      <input
                        className="form-input"
                        type="text"
                        id="x-username"
                        placeholder="@handle"
                        value={formData.xUsername}
                        onChange={handleInputChange('xUsername')}
                        onFocus={() => setCurrentTip(1)}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label" htmlFor="badge-select">BADGE</label>
                      <select
                        className="form-select"
                        id="badge-select"
                        value={formData.badge}
                        onChange={handleInputChange('badge')}
                      >
                        <option value="Content Creator">Content Creator</option>
                        <option value="Teleoperator">Teleoperator</option>
                        <option value="Both">Both</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ display: 'none' }}>
                      <label className="form-label" htmlFor="discord-username">Discord Username</label>
                      <input
                        className="form-input"
                        type="text"
                        id="discord-username"
                        placeholder="username#0000"
                        value={formData.discordUsername}
                        onChange={handleInputChange('discordUsername')}
                        onFocus={() => setCurrentTip(2)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="profile-image">Profile Picture (Optional)</label>
                      <input
                        className="form-input"
                        type="file"
                        id="profile-image"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ padding: '8px' }}
                      />
                    </div>

                    <button type="submit" className="form-submit" id="submit-card">
                      <span>⚙ Archive Explorer Record</span>
                    </button>
                  </form>
                </div>
              </div>

              {/* Live Preview */}
              <div className="preview animate-slide-right">
                <div className="preview__label">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="1" y="1" width="16" height="16" rx="2" stroke="#A97142" strokeWidth="1.2" fill="none" />
                    <path d="M 5 9 L 8 12 L 13 6" stroke="#D4A24C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  Live Preview — your card updates as you type
                </div>
                <div style={{ position: 'relative' }}>
                  <HandDrawnArrow direction="left" label="your card!" className="preview__arrow" />
                  <JournalCard data={formData} />
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
                  <button
                    type="button"
                    className="form-submit"
                    style={{ background: 'var(--color-bronze)', maxWidth: '250px' }}
                    onClick={() => {
                      const cardElement = document.querySelector('.journal-card-new__inner');
                      if (cardElement && window.html2canvas) {
                        window.html2canvas(cardElement, { scale: 2, backgroundColor: null }).then(canvas => {
                          const link = document.createElement('a');
                          link.download = 'PrismaX-Explorer-Card.png';
                          link.href = canvas.toDataURL('image/png');
                          link.click();
                        });
                      } else {
                        import('html2canvas').then(html2canvas => {
                          html2canvas.default(cardElement, { scale: 2, backgroundColor: null }).then(canvas => {
                            const link = document.createElement('a');
                            link.download = 'PrismaX-Explorer-Card.png';
                            link.href = canvas.toDataURL('image/png');
                            link.click();
                          });
                        });
                      }
                    }}
                  >
                    <span>Download Card</span>
                  </button>
                </div>

                {/* Pointing robot */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                  <RobotGuide pose="pointing" size={0.35} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* === SUCCESS SCREEN === */}
      {showSuccess && (
        <div className="success-overlay" id="success-screen">
          <div className="success-modal">
            <div className="success-modal__robot">
              <RobotGuide pose="celebrating" size={0.75} />
            </div>
            <h2 className="success-modal__title">🎉 Magnificent!</h2>
            <p className="success-modal__message">EXPLORER RECORD SUCCESSFULLY ARCHIVED</p>
            <p className="success-modal__sub">
              Welcome aboard, <strong>{formData.name || 'Explorer'}</strong>! Your journey with PrismaX begins now.
            </p>
            <div className="success-modal__actions">
              <button
                className="success-modal__btn success-modal__btn--primary"
                onClick={handleReset}
                id="btn-new-card"
              >
                CREATE ANOTHER
              </button>
              <button
                className="success-modal__btn success-modal__btn--secondary"
                onClick={() => setShowSuccess(false)}
                id="btn-close-success"
              >
                VIEW CARD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="site-footer-new" id="about" style={{
        backgroundColor: '#f5eedc',
        padding: '24px',
        textAlign: 'center',
        marginTop: '40px'
      }}>
        <p style={{ fontSize: '0.8rem', color: '#888', letterSpacing: '1px' }}>
          PrismaX Explorer Journal · All Records Verified
        </p>
      </footer>
    </div>
  );
}

/**
 * PageDoodles - Background decorative SVG elements
 * Mechanical doodles, gear sketches, and circuit traces scattered across the page
 */
function PageDoodles() {
  return (
    <div className="page-doodles" aria-hidden="true">
      {/* Top-left gear */}
      <svg width="120" height="120" viewBox="0 0 120 120" style={{ top: '10%', left: '5%' }}>
        <circle cx="60" cy="60" r="40" fill="none" stroke="#A97142" strokeWidth="1.5" strokeDasharray="8 4" />
        <circle cx="60" cy="60" r="25" fill="none" stroke="#A97142" strokeWidth="1" />
        <circle cx="60" cy="60" r="8" fill="none" stroke="#A97142" strokeWidth="1.5" />
        {/* Gear teeth */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <line
            key={i}
            x1={60 + 38 * Math.cos((angle * Math.PI) / 180)}
            y1={60 + 38 * Math.sin((angle * Math.PI) / 180)}
            x2={60 + 48 * Math.cos((angle * Math.PI) / 180)}
            y2={60 + 48 * Math.sin((angle * Math.PI) / 180)}
            stroke="#A97142"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* Top-right circuit */}
      <svg width="200" height="100" viewBox="0 0 200 100" style={{ top: '15%', right: '3%' }}>
        <path d="M 10 50 L 40 50 L 40 20 L 80 20 L 80 50 L 120 50 L 120 80 L 160 80 L 160 40 L 190 40" stroke="#A97142" strokeWidth="1" fill="none" />
        {[{x:40,y:50},{x:80,y:20},{x:80,y:50},{x:120,y:50},{x:120,y:80},{x:160,y:80},{x:160,y:40}].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="none" stroke="#A97142" strokeWidth="1" />
        ))}
      </svg>

      {/* Middle-left compass */}
      <svg width="80" height="80" viewBox="0 0 80 80" style={{ top: '55%', left: '2%' }}>
        <circle cx="40" cy="40" r="30" fill="none" stroke="#A97142" strokeWidth="1" />
        <line x1="40" y1="12" x2="40" y2="68" stroke="#A97142" strokeWidth="0.8" />
        <line x1="12" y1="40" x2="68" y2="40" stroke="#A97142" strokeWidth="0.8" />
        <path d="M 40 15 L 43 35 L 40 40 L 37 35 Z" fill="#A97142" opacity="0.3" />
        <text x="40" y="10" textAnchor="middle" fill="#A97142" fontSize="7" fontFamily="serif">N</text>
      </svg>

      {/* Bottom-right spring */}
      <svg width="60" height="150" viewBox="0 0 60 150" style={{ bottom: '10%', right: '6%' }}>
        <path d="M 10 10 C 50 20, 50 30, 10 40 C -10 48, 50 55, 50 65 C 50 75, 10 80, 10 90 C 10 100, 50 105, 50 115 C 50 125, 10 130, 10 140" stroke="#A97142" strokeWidth="1" fill="none" />
      </svg>

      {/* Middle-right bolt */}
      <svg width="40" height="40" viewBox="0 0 40 40" style={{ top: '40%', right: '10%' }}>
        <polygon points="20,2 35,10 35,30 20,38 5,30 5,10" fill="none" stroke="#A97142" strokeWidth="1.2" />
        <circle cx="20" cy="20" r="6" fill="none" stroke="#A97142" strokeWidth="1" />
        <line x1="17" y1="20" x2="23" y2="20" stroke="#A97142" strokeWidth="1" />
      </svg>
    </div>
  );
}

export default App;
