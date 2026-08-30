import React from 'react';
import { Clock, RefreshCw, Flame, CheckCircle2, Mail, BookOpen, Lock, Unlock } from 'lucide-react';

export default function MealCard({ 
  meal, 
  slotType, 
  slotLabel, 
  isLocked,
  onToggleLock,
  onSwapMeal, 
  onSendGmail, 
  onOpenRecipe, 
  altCount, 
  currentIdx 
}) {
  if (!meal) return null;

  const getSlotBadgeColor = () => {
    switch(slotType) {
      case 'morning': return 'slot-morning';
      case 'afternoon': return 'slot-afternoon';
      case 'night': return 'slot-night';
      default: return '';
    }
  };

  return (
    <div className={`meal-card glass-panel ${slotType}-card ${isLocked ? 'is-locked-card' : ''}`}>
      {/* Top Bar with Slot Badge, Lock Indicator & Time */}
      <div className="meal-card-top" onClick={() => onOpenRecipe(meal)}>
        <div className="top-badge-group">
          <div className={`meal-slot-badge ${getSlotBadgeColor()}`}>
            <span className="meal-emoji">{meal.icon}</span>
            <span className="slot-title">{slotLabel}</span>
          </div>

          {isLocked && (
            <span className="locked-pill-badge" title="This meal is locked and will not be shuffled">
              <Lock size={12} /> Locked
            </span>
          )}
        </div>

        <div className="meal-time">
          <Clock size={14} />
          <span>{meal.time}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="meal-card-body" onClick={() => onOpenRecipe(meal)} title="Click to view ingredients and cooking instructions">
        <h3 className="meal-title">{meal.title}</h3>
        <p className="meal-description">{meal.description}</p>

        <div className="meal-ingredients-box">
          <div className="ingredients-header">
            <span>Meal Contents (Click card for full recipe):</span>
          </div>
          <ul className="ingredients-list">
            {meal.items.map((item, i) => (
              <li key={i} className="ingredient-item">
                <CheckCircle2 size={15} className="check-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Nutritional Breakdown */}
        <div className="meal-nutrition-bar">
          <div className="nutrition-pill cal-pill">
            <Flame size={15} />
            <strong>{meal.scaledCalories}</strong>
            <span className="unit">kcal</span>
          </div>

          <div className="macro-pills">
            <div className="macro-chip protein">
              <span className="macro-label">Protein</span>
              <strong>{meal.scaledProtein}g</strong>
            </div>

            <div className="macro-chip carbs">
              <span className="macro-label">Carbs</span>
              <strong>{meal.scaledCarbs}g</strong>
            </div>

            <div className="macro-chip fat">
              <span className="macro-label">Fat</span>
              <strong>{meal.scaledFat}g</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="meal-card-footer">
        {/* Lock / Unlock Primary Action */}
        <div className="lock-action-bar">
          <button
            type="button"
            className={`btn btn-lock-toggle ${isLocked ? 'locked-active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleLock(slotType); }}
            title={isLocked ? "Click to unlock and allow swapping this meal" : "Click to lock this meal so shuffling won't change it"}
          >
            {isLocked ? (
              <>
                <Lock size={15} />
                <span>Locked (Click to Unlock)</span>
              </>
            ) : (
              <>
                <Unlock size={15} />
                <span>Lock This Meal</span>
              </>
            )}
          </button>
        </div>

        {/* Recipe View Button */}
        <button 
          type="button" 
          className="btn btn-recipe-view"
          onClick={() => onOpenRecipe(meal)}
        >
          <BookOpen size={16} />
          <span>View Recipe & How to Make</span>
        </button>

        <div className="card-footer-buttons">
          <button 
            type="button" 
            className={`btn btn-swap ${isLocked ? 'btn-disabled' : ''}`} 
            onClick={(e) => { 
              e.stopPropagation(); 
              if (!isLocked) onSwapMeal(slotType); 
            }}
            disabled={isLocked}
            title={isLocked ? "Unlock meal first to swap options" : "Swap for a different meal option"}
          >
            <RefreshCw size={15} />
            <span>{isLocked ? 'Locked' : `Swap (${currentIdx + 1}/${altCount})`}</span>
          </button>

          <button 
            type="button" 
            className="btn btn-gmail-meal" 
            onClick={(e) => { e.stopPropagation(); onSendGmail(slotType, meal); }}
            title="Send motivational reminder for this meal to your Gmail"
          >
            <Mail size={15} />
            <span>Gmail Motivation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
