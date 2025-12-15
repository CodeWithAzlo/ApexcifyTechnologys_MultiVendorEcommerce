import React from 'react';

export default function Spinner({size=24}) {
  return (
    <div style={{display:'inline-block', width:size, height:size}}>
      <svg viewBox="0 0 50 50" className="spinner">
        <circle cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
      </svg>
    </div>
  );
}
