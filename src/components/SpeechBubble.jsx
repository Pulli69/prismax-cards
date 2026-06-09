import React from 'react';

/**
 * SpeechBubble - Hand-drawn style speech bubble for the robot guide.
 */
const SpeechBubble = ({ children, direction = 'left', className = '' }) => {
  return (
    <div className={`speech-bubble speech-bubble--${direction} ${className}`}>
      <div className="speech-bubble__content">
        {children}
      </div>
      <svg
        className={`speech-bubble__tail speech-bubble__tail--${direction}`}
        width="30"
        height="20"
        viewBox="0 0 30 20"
      >
        {direction === 'left' ? (
          <path d="M 28 0 C 20 5, 8 8, 0 18 C 5 10, 15 5, 28 4 Z" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.2" />
        ) : (
          <path d="M 2 0 C 10 5, 22 8, 30 18 C 25 10, 15 5, 2 4 Z" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.2" />
        )}
      </svg>
    </div>
  );
};

export default SpeechBubble;
