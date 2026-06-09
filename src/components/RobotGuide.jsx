import React from 'react';

/**
 * RobotGuide - The PrismaX Explorer mascot.
 * A friendly, expressive, humanoid-inspired robot with warm golden-brown tones.
 * Slightly hand-drawn with subtle imperfections for a journal aesthetic.
 *
 * @param {Object} props
 * @param {'welcome'|'pointing'|'celebrating'|'thinking'|'small'} props.pose - The robot's current pose
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.size - Size multiplier (default 1)
 */
const RobotGuide = ({ pose = 'welcome', className = '', size = 1 }) => {
  const width = 280 * size;
  const height = 340 * size;

  return (
    <svg
      className={`robot-guide robot-guide--${pose} ${className}`}
      width={width}
      height={height}
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0 4px 12px rgba(74, 52, 39, 0.15))' }}
    >
      <defs>
        {/* Sketch filter for hand-drawn feel */}
        <filter id="sketch" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="4" result="turbulence" seed="2" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Warm glow for eyes */}
        <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4A24C" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#A97142" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#4A3427" stopOpacity="0.3" />
        </radialGradient>

        {/* Body gradient */}
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EFE2C1" />
          <stop offset="50%" stopColor="#D4A24C" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#A97142" stopOpacity="0.15" />
        </linearGradient>

        {/* Metallic sheen */}
        <linearGradient id="metalSheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4A24C" />
          <stop offset="50%" stopColor="#A97142" />
          <stop offset="100%" stopColor="#4A3427" />
        </linearGradient>

        <linearGradient id="antennaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4A24C" />
          <stop offset="100%" stopColor="#A97142" />
        </linearGradient>
      </defs>

      <g filter="url(#sketch)">
        {/* === ANTENNA === */}
        <line x1="140" y1="42" x2="140" y2="18" stroke="#A97142" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="140" cy="14" r="5.5" fill="#D4A24C" stroke="#4A3427" strokeWidth="1.5">
          <animate attributeName="r" values="5.5;6.5;5.5" dur="3s" repeatCount="indefinite" />
        </circle>
        {/* Antenna glow */}
        <circle cx="140" cy="14" r="8" fill="#D4A24C" opacity="0.2">
          <animate attributeName="opacity" values="0.2;0.45;0.2" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="r" values="8;11;8" dur="2.5s" repeatCount="indefinite" />
        </circle>

        {/* === HEAD === */}
        {/* Head shape - rounded rectangle with slight hand-drawn wobble */}
        <path
          d="M 90 48 C 90 43, 94 39, 100 39 L 180 40 C 186 40, 190 44, 190 49 L 191 105 C 191 111, 187 115, 181 115 L 99 114 C 93 114, 89 110, 89 104 Z"
          fill="#EFE2C1"
          stroke="#4A3427"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Head inner panel */}
        <path
          d="M 100 50 L 180 51 L 181 103 L 99 102 Z"
          fill="url(#bodyGrad)"
          stroke="#A97142"
          strokeWidth="1"
          strokeDasharray="3 2"
          opacity="0.5"
        />

        {/* === VISOR / FACE PLATE === */}
        <path
          d="M 105 56 C 105 53, 108 50, 112 50 L 168 51 C 172 51, 175 54, 175 57 L 175 92 C 175 96, 172 99, 168 99 L 112 98 C 108 98, 105 95, 105 92 Z"
          fill="#4A3427"
          opacity="0.12"
          stroke="#A97142"
          strokeWidth="1.2"
        />

        {/* === EYES === */}
        {pose === 'celebrating' ? (
          <>
            {/* Happy squint eyes */}
            <path d="M 118 72 C 122 65, 132 65, 136 72" stroke="#D4A24C" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M 148 72 C 152 65, 162 65, 166 72" stroke="#D4A24C" strokeWidth="3" strokeLinecap="round" fill="none" />
          </>
        ) : pose === 'thinking' ? (
          <>
            {/* Thinking eyes - one raised */}
            <ellipse cx="127" cy="72" rx="10" ry="11" fill="url(#eyeGlow)" stroke="#4A3427" strokeWidth="1.8" />
            <circle cx="127" cy="70" r="4" fill="#4A3427" />
            <circle cx="129" cy="68" r="1.5" fill="#EFE2C1" />
            <ellipse cx="157" cy="69" rx="10" ry="11" fill="url(#eyeGlow)" stroke="#4A3427" strokeWidth="1.8" />
            <circle cx="160" cy="67" r="4" fill="#4A3427">
              <animate attributeName="cx" values="160;155;160" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="161" cy="65" r="1.5" fill="#EFE2C1" />
          </>
        ) : (
          <>
            {/* Normal friendly eyes with blink */}
            <ellipse cx="127" cy="72" rx="10" ry="11" fill="url(#eyeGlow)" stroke="#4A3427" strokeWidth="1.8">
              <animate attributeName="ry" values="11;11;1;11;11" dur="5s" keyTimes="0;0.45;0.5;0.55;1" repeatCount="indefinite" />
            </ellipse>
            <circle cx="127" cy="70" r="4" fill="#4A3427">
              <animate attributeName="r" values="4;4;0.5;4;4" dur="5s" keyTimes="0;0.45;0.5;0.55;1" repeatCount="indefinite" />
            </circle>
            <circle cx="129" cy="68" r="1.5" fill="#EFE2C1" />

            <ellipse cx="157" cy="72" rx="10" ry="11" fill="url(#eyeGlow)" stroke="#4A3427" strokeWidth="1.8">
              <animate attributeName="ry" values="11;11;1;11;11" dur="5s" keyTimes="0;0.45;0.5;0.55;1" repeatCount="indefinite" />
            </ellipse>
            <circle cx="157" cy="70" r="4" fill="#4A3427">
              <animate attributeName="r" values="4;4;0.5;4;4" dur="5s" keyTimes="0;0.45;0.5;0.55;1" repeatCount="indefinite" />
            </circle>
            <circle cx="159" cy="68" r="1.5" fill="#EFE2C1" />
          </>
        )}

        {/* === MOUTH === */}
        {pose === 'celebrating' ? (
          <path d="M 125 88 C 132 97, 150 97, 158 88" stroke="#4A3427" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        ) : pose === 'thinking' ? (
          <path d="M 132 91 L 150 89" stroke="#4A3427" strokeWidth="2" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M 128 88 C 134 94, 148 94, 154 88" stroke="#4A3427" strokeWidth="2" strokeLinecap="round" fill="none" />
        )}

        {/* === CHEEK MARKS === */}
        <circle cx="108" cy="82" r="6" fill="#D4A24C" opacity="0.15" />
        <circle cx="174" cy="82" r="6" fill="#D4A24C" opacity="0.15" />

        {/* Ear panels */}
        <rect x="82" y="58" width="9" height="30" rx="3" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" />
        <rect x="189" y="58" width="9" height="30" rx="3" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" />
        <line x1="86" y1="63" x2="86" y2="83" stroke="#D4A24C" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="194" y1="63" x2="194" y2="83" stroke="#D4A24C" strokeWidth="1" strokeDasharray="2 3" />

        {/* === NECK === */}
        <rect x="128" y="114" width="24" height="14" rx="3" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" />
        <line x1="135" y1="117" x2="135" y2="125" stroke="#D4A24C" strokeWidth="0.8" />
        <line x1="140" y1="117" x2="140" y2="125" stroke="#D4A24C" strokeWidth="0.8" />
        <line x1="145" y1="117" x2="145" y2="125" stroke="#D4A24C" strokeWidth="0.8" />

        {/* === TORSO === */}
        <path
          d="M 88 128 C 86 126, 88 122, 94 122 L 186 123 C 192 123, 194 127, 192 129 L 195 224 C 195 230, 191 234, 185 234 L 95 233 C 89 233, 85 229, 85 223 Z"
          fill="#EFE2C1"
          stroke="#4A3427"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Chest panel */}
        <path
          d="M 105 138 L 175 139 L 176 198 L 104 197 Z"
          fill="#F5E7C8"
          stroke="#A97142"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* PrismaX chest emblem */}
        <path
          d="M 130 150 L 140 142 L 150 150 L 145 162 L 135 162 Z"
          fill="none"
          stroke="#D4A24C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="140" cy="154" r="3.5" fill="#D4A24C" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Chest detail lines */}
        <line x1="110" y1="170" x2="130" y2="170" stroke="#A97142" strokeWidth="0.8" opacity="0.5" />
        <line x1="150" y1="170" x2="170" y2="170" stroke="#A97142" strokeWidth="0.8" opacity="0.5" />
        <line x1="110" y1="178" x2="125" y2="178" stroke="#A97142" strokeWidth="0.8" opacity="0.5" />
        <line x1="155" y1="178" x2="170" y2="178" stroke="#A97142" strokeWidth="0.8" opacity="0.5" />

        {/* Belt/Waist */}
        <rect x="88" y="210" width="104" height="8" rx="2" fill="#A97142" opacity="0.3" stroke="#4A3427" strokeWidth="1.2" />
        <circle cx="140" cy="214" r="4" fill="#D4A24C" stroke="#4A3427" strokeWidth="1" />

        {/* === ARMS === */}
        {pose === 'welcome' && (
          <>
            {/* Left arm - waving */}
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="-5 78 140;10 78 140;-5 78 140"
                dur="2.5s"
                repeatCount="indefinite"
              />
              <path
                d="M 86 132 C 72 135, 58 145, 50 160 C 44 172, 38 178, 30 172"
                stroke="#4A3427"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Upper arm segment */}
              <rect x="55" y="142" width="22" height="12" rx="6" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" transform="rotate(-20 66 148)" />
              {/* Hand */}
              <circle cx="30" cy="172" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
              <path d="M 24 168 L 22 162" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 28 166 L 27 160" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 33 167 L 33 161" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            {/* Right arm - relaxed */}
            <path
              d="M 194 132 C 208 140, 218 158, 220 180 C 221 195, 218 208, 210 212"
              stroke="#4A3427"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="207" y="155" width="22" height="12" rx="6" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" transform="rotate(15 218 161)" />
            <circle cx="210" cy="212" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
            <line x1="205" y1="216" x2="203" y2="222" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="210" y1="218" x2="209" y2="224" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="215" y1="217" x2="215" y2="223" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}

        {pose === 'pointing' && (
          <>
            {/* Left arm relaxed */}
            <path
              d="M 86 132 C 72 140, 62 158, 60 180 C 59 195, 62 208, 70 212"
              stroke="#4A3427"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="70" cy="212" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
            {/* Right arm pointing */}
            <path
              d="M 194 140 C 215 138, 235 130, 252 120"
              stroke="#4A3427"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="218" y="126" width="22" height="12" rx="6" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.5" transform="rotate(-12 229 132)" />
            {/* Pointing hand */}
            <circle cx="252" cy="118" r="8" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
            <path d="M 258 114 L 268 108" stroke="#4A3427" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {pose === 'celebrating' && (
          <>
            {/* Both arms up */}
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="-3 78 135;3 78 135;-3 78 135"
                dur="0.6s"
                repeatCount="indefinite"
              />
              <path
                d="M 86 132 C 68 120, 50 100, 42 78"
                stroke="#4A3427"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="42" cy="75" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
              <path d="M 36 70 L 33 63" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 41 68 L 39 61" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 46 69 L 46 62" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="3 202 135;-3 202 135;3 202 135"
                dur="0.6s"
                repeatCount="indefinite"
              />
              <path
                d="M 194 132 C 212 120, 230 100, 238 78"
                stroke="#4A3427"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="238" cy="75" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
              <path d="M 232 70 L 230 63" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 237 68 L 236 61" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 243 69 L 244 62" stroke="#4A3427" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Celebration sparkles */}
            <g opacity="0.7">
              <path d="M 55 55 L 58 48 L 61 55 L 68 52 L 61 55 L 64 62 L 61 55 L 54 58 Z" fill="#D4A24C">
                <animate attributeName="opacity" values="0.7;1;0.4;0.7" dur="1.2s" repeatCount="indefinite" />
              </path>
              <path d="M 215 48 L 218 41 L 221 48 L 228 45 L 221 48 L 224 55 L 221 48 L 214 51 Z" fill="#D4A24C">
                <animate attributeName="opacity" values="0.4;0.7;1;0.4" dur="1.2s" repeatCount="indefinite" />
              </path>
              <path d="M 135 22 L 137 17 L 139 22 L 144 20 L 139 22 L 141 27 L 139 22 L 134 24 Z" fill="#D4A24C">
                <animate attributeName="opacity" values="1;0.4;0.7;1" dur="1.2s" repeatCount="indefinite" />
              </path>
            </g>
          </>
        )}

        {pose === 'thinking' && (
          <>
            {/* Left arm - chin */}
            <path
              d="M 86 132 C 72 128, 82 115, 96 105"
              stroke="#4A3427"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="98" cy="103" r="8" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
            {/* Right arm relaxed */}
            <path
              d="M 194 132 C 208 140, 218 158, 220 180 C 221 195, 218 208, 210 212"
              stroke="#4A3427"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="210" cy="212" r="10" fill="#EFE2C1" stroke="#4A3427" strokeWidth="2" />
            {/* Thought bubbles */}
            <circle cx="78" cy="55" r="3" fill="#A97142" opacity="0.3" />
            <circle cx="68" cy="42" r="5" fill="#A97142" opacity="0.25" />
            <circle cx="55" cy="28" r="8" fill="#A97142" opacity="0.2" />
          </>
        )}

        {pose === 'small' && (
          <>
            {/* Simple arms for small/card version */}
            <path
              d="M 86 135 C 75 145, 68 165, 70 180"
              stroke="#4A3427"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="70" cy="182" r="7" fill="#EFE2C1" stroke="#4A3427" strokeWidth="1.5" />
            <path
              d="M 194 135 C 205 145, 212 165, 210 180"
              stroke="#4A3427"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="210" cy="182" r="7" fill="#EFE2C1" stroke="#4A3427" strokeWidth="1.5" />
          </>
        )}

        {/* === LEGS === */}
        {/* Left leg */}
        <path
          d="M 115 233 L 112 278 C 112 282, 110 286, 106 288 L 98 292"
          stroke="#4A3427"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="108" y="248" width="14" height="10" rx="5" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.2" />
        {/* Left foot */}
        <path
          d="M 92 288 C 88 288, 84 292, 84 296 L 84 302 C 84 306, 88 308, 92 308 L 118 308 C 122 308, 124 305, 122 302 L 118 292 Z"
          fill="#EFE2C1"
          stroke="#4A3427"
          strokeWidth="2"
        />

        {/* Right leg */}
        <path
          d="M 165 233 L 168 278 C 168 282, 170 286, 174 288 L 182 292"
          stroke="#4A3427"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="158" y="248" width="14" height="10" rx="5" fill="#EFE2C1" stroke="#A97142" strokeWidth="1.2" />
        {/* Right foot */}
        <path
          d="M 188 288 C 192 288, 196 292, 196 296 L 196 302 C 196 306, 192 308, 188 308 L 162 308 C 158 308, 156 305, 158 302 L 162 292 Z"
          fill="#EFE2C1"
          stroke="#4A3427"
          strokeWidth="2"
        />

        {/* === SCREW DETAILS === */}
        <circle cx="100" cy="130" r="3" fill="none" stroke="#A97142" strokeWidth="1" />
        <line x1="98" y1="130" x2="102" y2="130" stroke="#A97142" strokeWidth="0.8" />
        <circle cx="180" cy="130" r="3" fill="none" stroke="#A97142" strokeWidth="1" />
        <line x1="178" y1="130" x2="182" y2="130" stroke="#A97142" strokeWidth="0.8" />

        {/* Rivet marks on torso */}
        <circle cx="94" cy="150" r="1.5" fill="#A97142" opacity="0.4" />
        <circle cx="186" cy="150" r="1.5" fill="#A97142" opacity="0.4" />
        <circle cx="94" cy="200" r="1.5" fill="#A97142" opacity="0.4" />
        <circle cx="186" cy="200" r="1.5" fill="#A97142" opacity="0.4" />
      </g>
    </svg>
  );
};

export default RobotGuide;
