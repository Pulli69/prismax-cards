import React from 'react';

/**
 * HandDrawnArrow - SVG arrows with a sketchy, hand-drawn feel.
 */
const HandDrawnArrow = ({ direction = 'right', label = '', className = '' }) => {
  const arrows = {
    right: (
      <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className={className}>
        <path
          d="M 5 35 C 15 30, 30 28, 50 32 C 70 36, 85 30, 105 25"
          stroke="#A97142"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="6 3"
        />
        <path d="M 98 20 L 108 25 L 100 32" stroke="#A97142" strokeWidth="2" strokeLinecap="round" fill="none" />
        {label && (
          <text x="60" y="52" textAnchor="middle" fill="#A97142" fontSize="11" fontFamily="'Caveat', cursive">
            {label}
          </text>
        )}
      </svg>
    ),
    down: (
      <svg width="60" height="120" viewBox="0 0 60 120" fill="none" className={className}>
        <path
          d="M 30 5 C 28 20, 35 40, 30 60 C 25 80, 32 95, 30 105"
          stroke="#A97142"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="6 3"
        />
        <path d="M 25 98 L 30 108 L 35 98" stroke="#A97142" strokeWidth="2" strokeLinecap="round" fill="none" />
        {label && (
          <text x="45" y="65" fill="#A97142" fontSize="11" fontFamily="'Caveat', cursive" transform="rotate(90, 45, 65)">
            {label}
          </text>
        )}
      </svg>
    ),
    left: (
      <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className={className}>
        <path
          d="M 115 35 C 105 30, 90 28, 70 32 C 50 36, 35 30, 15 25"
          stroke="#A97142"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="6 3"
        />
        <path d="M 22 20 L 12 25 L 20 32" stroke="#A97142" strokeWidth="2" strokeLinecap="round" fill="none" />
        {label && (
          <text x="60" y="52" textAnchor="middle" fill="#A97142" fontSize="11" fontFamily="'Caveat', cursive">
            {label}
          </text>
        )}
      </svg>
    ),
  };

  return arrows[direction] || arrows.right;
};

export default HandDrawnArrow;
