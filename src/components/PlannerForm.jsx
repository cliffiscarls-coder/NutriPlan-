import React from 'react';
import { User, Weight, Calendar, Activity, Target, ShieldAlert, Sparkles } from 'lucide-react';

export default function PlannerForm({ formData, onChange, onSubmit, errors, onQuickPreset }) {
  const handleGenderSelect = (gender) => {
    onChange('gender', gender);
  };

  const handleInputChange = (field, e) => {
    const rawVal = e.target.value;

    // Reject boolean strings or weird values explicitly
    if (rawVal === 'true' || rawVal === 'false') {
      return;
    }

    onChange(field, rawVal);
  };

  return (
    <div className="planner-card glass-panel">
      <div className="card-header">
        <h2 className="card-title">
          <User className="card-title-icon" size={22} />
          Your Physical Profile
        </h2>
        <p className="card-description">
          Enter your details to generate your customized 1-day meal plan.
        </p>
      </div>

      <form onSubmit={onSubmit} className="planner-form">
        {/* Gender Selection */}
        <div className="form-group">
          <label className="form-label">
            Select Gender <span className="required-star">*</span>
            <span className="label-hint">(Male or Female only)</span>
          </label>

          <div className="gender-options">
            <button
              type="button"
              className={`gender-btn ${formData.gender === 'male' ? 'active' : ''}`}
              onClick={() => handleGenderSelect('male')}
            >
              <span className="gender-icon">👨</span>
              <span className="gender-title">Male</span>
            </button>

            <button
              type="button"
              className={`gender-btn ${formData.gender === 'female' ? 'active' : ''}`}
              onClick={() => handleGenderSelect('female')}
            >
              <span className="gender-icon">👩</span>
              <span className="gender-title">Female</span>
            </button>
          </div>
          {errors.gender && <div className="error-message"><ShieldAlert size={14} /> {errors.gender}</div>}
        </div>

        <div className="form-row">
          {/* Weight Input */}
          <div className="form-group">
            <div className="label-wrapper">
              <label className="form-label" htmlFor="weight-input">
                <Weight size={16} /> Body Weight
              </label>
              <span className="badge-bound">30 - 200 kg</span>
            </div>

            <div className="input-with-unit">
              <input
                id="weight-input"
                type="number"
                min="30"
                max="200"
                step="1"
                className={`form-input ${errors.weight ? 'input-error' : ''}`}
                value={formData.weight}
                onChange={(e) => handleInputChange('weight', e)}
                placeholder="e.g. 48"
              />
              <span className="unit-tag">kg</span>
            </div>

            <input
              type="range"
              min="30"
              max="200"
              className="range-slider"
              value={Number(formData.weight) >= 30 && Number(formData.weight) <= 200 ? formData.weight : 48}
              onChange={(e) => handleInputChange('weight', e)}
            />

            {errors.weight && <div className="error-message"><ShieldAlert size={14} /> {errors.weight}</div>}
          </div>

          {/* Age Input */}
          <div className="form-group">
            <div className="label-wrapper">
              <label className="form-label" htmlFor="age-input">
                <Calendar size={16} /> Age
              </label>
              <span className="badge-bound">10 - 100 yrs</span>
            </div>

            <div className="input-with-unit">
              <input
                id="age-input"
                type="number"
                min="10"
                max="100"
                step="1"
                className={`form-input ${errors.age ? 'input-error' : ''}`}
                value={formData.age}
                onChange={(e) => handleInputChange('age', e)}
                placeholder="e.g. 30"
              />
              <span className="unit-tag">yrs</span>
            </div>

            <input
              type="range"
              min="10"
              max="100"
              className="range-slider"
              value={Number(formData.age) >= 10 && Number(formData.age) <= 100 ? formData.age : 30}
              onChange={(e) => handleInputChange('age', e)}
            />

            {errors.age && <div className="error-message"><ShieldAlert size={14} /> {errors.age}</div>}
          </div>
        </div>

        {/* Goal & Activity Modifiers */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="goal-select">
              <Target size={16} /> Health Goal
            </label>
            <select
              id="goal-select"
              className="form-select"
              value={formData.goal}
              onChange={(e) => onChange('goal', e.target.value)}
            >
              <option value="maintain">Maintain Weight (Balanced Energy)</option>
              <option value="weight_loss">Weight Loss (Caloric Deficit -15%)</option>
              <option value="muscle_gain">Muscle Gain & Strength (+15%)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="activity-select">
              <Activity size={16} /> Daily Activity Level
            </label>
            <select
              id="activity-select"
              className="form-select"
              value={formData.activity}
              onChange={(e) => onChange('activity', Number(e.target.value))}
            >
              <option value="1.2">Sedentary (Little or no exercise)</option>
              <option value="1.375">Lightly Active (1-3 days/week)</option>
              <option value="1.55">Moderately Active (3-5 days/week)</option>
              <option value="1.725">Very Active (6-7 days/week)</option>
            </select>
          </div>
        </div>

        {/* Submit & Quick Preset Action */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-generate">
            <Sparkles size={18} />
            <span>Generate 1-Day Meal Plan</span>
          </button>

          <button 
            type="button" 
            className="btn btn-ghost"
            onClick={onQuickPreset}
          >
            Example: Male, 48kg, 30 yrs
          </button>
        </div>
      </form>
    </div>
  );
}
