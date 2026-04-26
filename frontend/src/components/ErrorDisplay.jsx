import React from 'react';

export default function ErrorDisplay({ error }) {
  if (!error) return null;
  
  return (
    <div className="error-banner">
      <h4>Error Generating Profile</h4>
      <p>{error}</p>
    </div>
  );
}
