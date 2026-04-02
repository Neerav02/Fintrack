import React, { useEffect, useState } from 'react';
import './FintechBackground.css';

export default function FintechBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`orb-bg-container ${mounted ? 'mounted' : ''}`}>
      {/* Deep Space Background Layer */}
      <div className="orb-bg-base"></div>

      {/* Massive Orbiting Blurred Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      
      {/* Very faint, slow-moving particle field */}
      <div className="orb-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 20}s`
            }}
          ></div>
        ))}
      </div>

      {/* Grid overlay for texture - Extremely subtle */}
      <div className="orb-texture-overlay"></div>
    </div>
  );
}
