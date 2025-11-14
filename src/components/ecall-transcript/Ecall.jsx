// QuarterlySection.jsx
import React from 'react';
import './Ecall.css';

const QuarterlySection = ({ yearRange, quarters }) => {
  return (
    <div className="ec-container">
      <h1 className="ec-title">Earning Call Transcript</h1>

      <div className="ec-year-tabs">
        <span>FY 2025 - 26</span>
        <span>FY 2024 - 25</span>
        <span>FY 2023 - 24</span>
        <span>FY 2022 - 23</span>
        <span>FY 2021 - 22</span>
        <span>FY 2020 - 21</span>
      </div>

      <div className="ec-section">
        <h2 className="ec-subtitle">Quarterly Earning Call Transcript and Recording</h2>
        <p className="ec-year-label">{yearRange}</p>

        <div className="ec-quarter-list">
          {quarters.map((q, idx) => (
            <div key={idx} className="ec-quarter-item">
              <div className="ec-quarter-name">{q.name}</div>
              <div className="ec-icons">
                <button className="ec-icon-btn">📞</button>
                <button className="ec-icon-btn">⬇️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuarterlySection;
