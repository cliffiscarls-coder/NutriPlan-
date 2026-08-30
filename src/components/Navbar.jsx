import React from 'react';
import { Sun, Moon, Sparkles, Utensils } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, userProfile, onLoadSample }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="brand-icon">
            <Utensils size={24} />
          </div>
          <div>
            <h1 className="brand-title">NutriPlan</h1>
            <span className="brand-subtitle">Smart 1-Day Meal Generator</span>
          </div>
        </div>

        <div className="navbar-actions">
          <button 
            type="button" 
            className="btn btn-secondary btn-sample"
            onClick={onLoadSample}
            title="Load sample preset: 30 yrs old, 48 kg, Male"
          >
            <Sparkles size={16} />
            <span>Load Sample (30y, 48kg, ♂)</span>
          </button>

          <button 
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            <div className={`theme-toggle-track ${theme}`}>
              <div className="theme-toggle-thumb">
                {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
              </div>
            </div>
            <span className="theme-label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
