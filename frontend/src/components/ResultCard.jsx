import React, { useState } from 'react';

export default function ResultCard({ title, content, children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="result-card">
      <div className="result-card-header" onClick={() => setIsOpen(!isOpen)}>
        <h3>
          <span style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', display: 'inline-block' }}>▶</span>
          {title}
        </h3>
      </div>
      
      {isOpen && (
        <div className="result-card-content">
          {content && (
            <div className="result-text">
              <button 
                className={`copy-btn ${copied ? 'copied' : ''}`}
                onClick={() => handleCopy(content)}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
              {content}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
