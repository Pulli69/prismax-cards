import React from 'react';

const JournalCard = ({ data, className = '' }) => {
  const { name, xUsername, discordUsername, role, badge, profileImage } = data || {};

  return (
    <div className={`journal-card-new ${className}`}>
      <div className="journal-card-new__inner" style={{
        backgroundColor: '#3b2a1a',
        color: '#f5eedc',
        border: '2px solid rgba(245, 238, 220, 0.4)',
        borderRadius: '14px',
        padding: '20px 24px',
        position: 'relative',
        boxSizing: 'border-box',
        overflow: 'hidden',
        fontFamily: "'Patrick Hand', cursive",
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textAlign: 'left'
      }}>
        {/* Corner tics */}
        <div style={{position: 'absolute', top: 8, left: 8, width: 10, height: 10, borderTop: '2px solid #f5eedc', borderLeft: '2px solid #f5eedc', opacity: 0.3}} />
        <div style={{position: 'absolute', top: 8, right: 8, width: 10, height: 10, borderTop: '2px solid #f5eedc', borderRight: '2px solid #f5eedc', opacity: 0.3}} />
        <div style={{position: 'absolute', bottom: 8, left: 8, width: 10, height: 10, borderBottom: '2px solid #f5eedc', borderLeft: '2px solid #f5eedc', opacity: 0.3}} />
        <div style={{position: 'absolute', bottom: 8, right: 8, width: 10, height: 10, borderBottom: '2px solid #f5eedc', borderRight: '2px solid #f5eedc', opacity: 0.3}} />

        {/* Watermark */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-15deg)',
          fontSize: '4.5rem',
          fontWeight: 'bold',
          color: 'rgba(245, 238, 220, 0.04)',
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          letterSpacing: '8px',
          zIndex: 0
        }}>
          PRISMAX
        </div>

        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ fontStyle: 'italic', fontFamily: "'Indie Flower', cursive", fontSize: '1rem', color: '#f5eedc' }}>
            Explorer Record
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'rosybrown', fontWeight: 'bold', fontSize: '0.95rem', lineHeight: 1, fontFamily: "'Permanent Marker', cursive" }}>PrismaX</div>
            <div style={{ fontSize: '0.55rem', color: 'rgba(245, 238, 220, 0.6)', letterSpacing: '1px', fontFamily: "'Shadows Into Light', cursive" }}>EST. 2024</div>
          </div>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1, marginTop: '12px', flex: 1 }}>
          
          {/* Left Side: Fields */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ fontSize: '0.55rem', letterSpacing: '1.5px', opacity: 0.7, textTransform: 'uppercase', fontWeight: 600, fontFamily: "'Shadows Into Light', cursive" }}>
                CONTRIBUTING AUTHOR NAME
              </div>
              <div style={{ fontSize: '1.1rem', borderBottom: '1px dashed rgba(245,238,220,0.3)', minHeight: '1.3em', paddingBottom: '2px', fontFamily: "'Caveat', cursive" }}>
                {name || '—'}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ fontSize: '0.55rem', letterSpacing: '1.5px', opacity: 0.7, textTransform: 'uppercase', fontWeight: 600, fontFamily: "'Shadows Into Light', cursive" }}>
                CONTRIBUTOR ROLE
              </div>
              <div style={{ fontSize: '1rem', borderBottom: '1px dashed rgba(245,238,220,0.3)', minHeight: '1.3em', paddingBottom: '2px', color: '#D4A24C', fontFamily: "'Kalam', cursive" }}>
                {role || '—'}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ fontSize: '0.55rem', letterSpacing: '1.5px', opacity: 0.7, textTransform: 'uppercase', fontWeight: 600, fontFamily: "'Shadows Into Light', cursive" }}>
                USERNAME
              </div>
              <div style={{ fontSize: '1rem', borderBottom: '1px dashed rgba(245,238,220,0.3)', minHeight: '1.3em', paddingBottom: '2px', fontFamily: "'Kalam', cursive" }}>
                {xUsername ? `@${xUsername}` : '—'}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ fontSize: '0.55rem', letterSpacing: '1.5px', opacity: 0.7, textTransform: 'uppercase', fontWeight: 600, fontFamily: "'Shadows Into Light', cursive" }}>
                BADGE
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {(badge === 'Content Creator' || badge === 'Both') && (
                  <div style={{
                    padding: '3px 10px',
                    borderRadius: '20px',
                    fontSize: '0.6rem',
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    border: '1px solid #ff9800',
                    backgroundColor: '#ff9800',
                    color: '#3b2a1a',
                  }}>
                    Content Creator
                  </div>
                )}
                {(badge === 'Teleoperator' || badge === 'Both') && (
                  <div style={{
                    padding: '3px 10px',
                    borderRadius: '20px',
                    fontSize: '0.6rem',
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    border: '1px solid #00bcd4',
                    backgroundColor: '#00bcd4',
                    color: '#3b2a1a',
                  }}>
                    Teleoperator
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side: Profile Image Placeholder */}
          <div style={{ width: '35%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              border: '2px dashed rgba(245,238,220,0.3)',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.2)',
              overflow: 'hidden',
              position: 'relative',
              transform: 'rotate(2deg)'
            }}>
              {profileImage ? (
                <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: '0.7rem', opacity: 0.5, textAlign: 'center', fontWeight: 'bold', letterSpacing: '1px' }}>PROFILE<br/>IMAGE</span>
              )}
            </div>
          </div>

        </div>

        {/* Footer Row */}
        <div style={{ position: 'relative', zIndex: 1, marginTop: '10px' }}>
          <hr style={{ border: 'none', borderTop: '1px solid rgba(245,238,220,0.2)', margin: '0 0 8px 0' }} />
          <div style={{ textAlign: 'right', fontSize: '0.65rem', fontFamily: "'Kalam', cursive", opacity: 0.6, letterSpacing: '1px' }}>
            #--- · v1.0
          </div>
        </div>

      </div>
    </div>
  );
};

export default JournalCard;
