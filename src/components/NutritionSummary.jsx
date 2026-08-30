import React from 'react';
import { Flame, Activity, Zap, BarChart3, Shuffle, Printer, CheckCircle, Mail } from 'lucide-react';

export default function NutritionSummary({ planData, nutritionInfo, onShuffleAll, onOpenGmailModal, userProfile, lockedSlots = {} }) {
  if (!planData || !nutritionInfo) return null;

  const { totalCalories, totalProtein, totalCarbs, totalFat, targetCalories } = planData;
  const { bmr, tdee } = nutritionInfo;

  const lockedCount = Object.values(lockedSlots).filter(Boolean).length;
  const isAllLocked = lockedCount === 3;

  // Calculate percentage of target
  const calPercent = Math.min(Math.round((totalCalories / targetCalories) * 100), 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="summary-section glass-panel">
      <div className="summary-header">
        <div>
          <h2 className="summary-title">
            <BarChart3 className="title-icon" size={24} />
            Total Daily Nutrition Summary
          </h2>
          <p className="summary-subtitle">
            Calculated for a {userProfile.age} year old {userProfile.gender} weighing {userProfile.weight} kg
          </p>
        </div>

        <div className="summary-actions">
          <button type="button" className="btn btn-primary btn-gmail-hero" onClick={() => onOpenGmailModal('all')}>
            <Mail size={16} />
            <span>Gmail Reminders</span>
          </button>

          <button 
            type="button" 
            className={`btn btn-secondary ${isAllLocked ? 'btn-disabled' : ''}`}
            onClick={onShuffleAll}
            disabled={isAllLocked}
            title={isAllLocked ? "All meals are locked! Unlock a meal card below to shuffle." : lockedCount > 0 ? `Shuffling will only change the ${3 - lockedCount} unlocked meal(s)` : "Shuffle all meals"}
          >
            <Shuffle size={16} />
            <span>
              {isAllLocked 
                ? 'All Meals Locked' 
                : lockedCount > 0 
                  ? `Shuffle Unlocked (${3 - lockedCount})` 
                  : 'Shuffle Meals'}
            </span>
          </button>
          
          <button type="button" className="btn btn-outline print-hide" onClick={handlePrint}>
            <Printer size={16} />
            <span>Print Plan</span>
          </button>
        </div>
      </div>

      <div className="summary-grid">
        {/* Total Calories Highlight Card */}
        <div className="summary-card cal-hero-card">
          <div className="card-top">
            <span className="hero-label">TOTAL DAILY CALORIES</span>
            <span className="cal-fire-icon"><Flame size={28} /></span>
          </div>

          <div className="total-calories-display">
            <span className="total-calories-num">{totalCalories}</span>
            <span className="total-calories-unit">kcal / 1 day</span>
          </div>

          <div className="target-progress-box">
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${calPercent}%` }}
              ></div>
            </div>
            <div className="target-text">
              <span>Target: <strong>{targetCalories} kcal</strong></span>
              <span><strong>{calPercent}%</strong> matched</span>
            </div>
          </div>
        </div>

        {/* BMR & Energy Metrics */}
        <div className="summary-card metrics-card">
          <h4 className="metric-card-title">Metabolic Benchmarks</h4>
          
          <div className="metric-row">
            <div className="metric-item">
              <span className="metric-icon"><Zap size={18} /></span>
              <div>
                <span className="metric-name">Basal Metabolic Rate (BMR)</span>
                <span className="metric-val">{bmr} kcal/day</span>
              </div>
            </div>

            <div className="metric-item">
              <span className="metric-icon"><Activity size={18} /></span>
              <div>
                <span className="metric-name">Maintenance Energy (TDEE)</span>
                <span className="metric-val">{tdee} kcal/day</span>
              </div>
            </div>
          </div>

          <div className="goal-badge">
            <CheckCircle size={15} />
            <span>Goal: {userProfile.goal === 'maintain' ? 'Maintenance' : userProfile.goal === 'weight_loss' ? 'Fat Loss (-15%)' : 'Muscle Gain (+15%)'}</span>
          </div>
        </div>

        {/* Total Macros Breakdown */}
        <div className="summary-card macros-hero-card">
          <h4 className="metric-card-title">Total Macros Distribution</h4>

          <div className="macro-bar-group">
            <div className="macro-bar-item">
              <div className="macro-bar-info">
                <span>Protein</span>
                <strong>{totalProtein} g</strong>
              </div>
              <div className="macro-track">
                <div className="macro-fill protein-fill" style={{ width: `${Math.min((totalProtein * 4 / totalCalories) * 100, 100)}%` }}></div>
              </div>
            </div>

            <div className="macro-bar-item">
              <div className="macro-bar-info">
                <span>Carbohydrates</span>
                <strong>{totalCarbs} g</strong>
              </div>
              <div className="macro-track">
                <div className="macro-fill carbs-fill" style={{ width: `${Math.min((totalCarbs * 4 / totalCalories) * 100, 100)}%` }}></div>
              </div>
            </div>

            <div className="macro-bar-item">
              <div className="macro-bar-info">
                <span>Fats</span>
                <strong>{totalFat} g</strong>
              </div>
              <div className="macro-track">
                <div className="macro-fill fat-fill" style={{ width: `${Math.min((totalFat * 9 / totalCalories) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
