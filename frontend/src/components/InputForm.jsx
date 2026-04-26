import React, { useState, useEffect } from 'react';

export default function InputForm({ onSubmit, loading }) {
  const [url, setUrl] = useState('');
  const [instructions, setInstructions] = useState('');
  const [resume, setResume] = useState(null);
  
  const [messageIndex, setMessageIndex] = useState(0);
  const [activeMessages, setActiveMessages] = useState(["Optimizing..."]);

  useEffect(() => {
    let interval;
    if (loading) {
      const messages = ["Agent is extracting your LinkedIn profile..."];
      if (resume) messages.push("Agent is reading your resume...");
      messages.push("Agent is analyzing keyword gaps...");
      if (instructions) messages.push("Agent is writing as per the custom instruction...");
      messages.push("Agent is optimizing your headline...");
      messages.push("Agent is writing your about section...");
      messages.push("Agent is formatting your experience bullets...");
      messages.push("Agent is finalizing your profile...");

      setActiveMessages(messages);
      setMessageIndex(0);

      interval = setInterval(() => {
        setMessageIndex((prev) => Math.min(prev + 1, messages.length - 1));
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [loading, resume, instructions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ url, instructions, resume });
  };

  return (
    <div className="glass-panel">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="url">LinkedIn Profile URL *</label>
          <input 
            type="url" 
            id="url" 
            placeholder="https://www.linkedin.com/in/username" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="resume">Resume (PDF, DOCX, TXT)</label>
          <input 
            type="file" 
            id="resume" 
            accept=".pdf,.docx,.txt"
            onChange={(e) => setResume(e.target.files[0])}
            disabled={loading}
          />
        </div>

        <div className="input-group">
          <label htmlFor="instructions">Custom Instructions (Optional)</label>
          <textarea 
            id="instructions" 
            rows="3"
            placeholder="e.g. Target Senior PM roles at AI startups" 
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            disabled={loading}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading || !url}>
          {loading ? (
            <>
              <div className="loader"></div>
              <span style={{ marginLeft: '0.5rem', fontWeight: '500' }}>{activeMessages[messageIndex]}</span>
            </>
          ) : 'Generate Profile'}
        </button>
      </form>
    </div>
  );
}
