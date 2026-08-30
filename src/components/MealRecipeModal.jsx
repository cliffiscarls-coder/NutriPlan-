import React, { useState } from 'react';
import { Utensils, Clock, ChefHat, Flame, CheckSquare, Square, X, Printer, Lightbulb, CheckCircle2 } from 'lucide-react';

export default function MealRecipeModal({ isOpen, onClose, meal }) {
  if (!isOpen || !meal) return null;

  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleIngredient = (index) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const toggleStep = (index) => {
    setCompletedSteps(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const ingredientsList = meal.detailedIngredients || meal.items || [];
  const instructionsList = meal.instructions || [
    'Prepare all raw ingredients as listed above.',
    'Cook items over medium heat until tender and thoroughly heated.',
    'Plate and enjoy your healthy meal!'
  ];

  return (
    <div className="registration-overlay">
      <div className="registration-card glass-panel recipe-modal-card">
        {/* Modal Top Bar */}
        <div className="recipe-modal-header">
          <div className="recipe-title-wrapper">
            <span className="recipe-emoji-badge">{meal.icon}</span>
            <div>
              <div className="recipe-meta-tags">
                <span className="recipe-tag">{meal.category}</span>
                <span className="recipe-tag-alt">{meal.tag}</span>
              </div>
              <h2 className="recipe-main-title">{meal.title}</h2>
            </div>
          </div>

          <button type="button" className="btn-icon-action print-hide" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* Recipe Quick Stats */}
        <div className="recipe-stats-bar">
          <div className="stat-pill">
            <Clock size={16} />
            <div>
              <span className="stat-label">Prep Time</span>
              <strong>{meal.prepTime || '10 mins'}</strong>
            </div>
          </div>

          <div className="stat-pill">
            <ChefHat size={16} />
            <div>
              <span className="stat-label">Cook Time</span>
              <strong>{meal.cookTime || '15 mins'}</strong>
            </div>
          </div>

          <div className="stat-pill">
            <Utensils size={16} />
            <div>
              <span className="stat-label">Difficulty</span>
              <strong>{meal.difficulty || 'Easy'}</strong>
            </div>
          </div>

          <div className="stat-pill cal-highlight">
            <Flame size={16} />
            <div>
              <span className="stat-label">Total Calories</span>
              <strong>{meal.scaledCalories || meal.calories} kcal</strong>
            </div>
          </div>
        </div>

        {/* Modal Content Grid */}
        <div className="recipe-body-grid">
          {/* Measured Ingredients Checklist */}
          <div className="recipe-section ingredients-section">
            <h3 className="section-subtitle">
              <CheckSquare size={18} /> Measured Ingredients
              <span className="subtitle-hint">(Click to check off)</span>
            </h3>

            <ul className="recipe-checklist">
              {ingredientsList.map((ingredient, i) => (
                <li 
                  key={i} 
                  className={`checklist-item ${checkedIngredients[i] ? 'checked' : ''}`}
                  onClick={() => toggleIngredient(i)}
                >
                  <span className="checkbox-icon">
                    {checkedIngredients[i] ? <CheckSquare size={18} className="icon-checked" /> : <Square size={18} className="icon-unchecked" />}
                  </span>
                  <span className="ingredient-text">{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-Step Cooking Instructions */}
          <div className="recipe-section instructions-section">
            <h3 className="section-subtitle">
              <ChefHat size={18} /> How to Make It (Step-by-Step)
            </h3>

            <ol className="instructions-timeline">
              {instructionsList.map((step, idx) => (
                <li 
                  key={idx} 
                  className={`timeline-step ${completedSteps[idx] ? 'step-done' : ''}`}
                  onClick={() => toggleStep(idx)}
                >
                  <div className="step-number">{idx + 1}</div>
                  <div className="step-content">
                    <p className="step-text">{step}</p>
                  </div>
                  {completedSteps[idx] && <CheckCircle2 size={18} className="step-check" />}
                </li>
              ))}
            </ol>

            {/* Chef Pro Tip */}
            {meal.chefTip && (
              <div className="chef-tip-box">
                <Lightbulb size={20} className="tip-icon" />
                <div>
                  <strong>Chef's Secret Tip:</strong>
                  <p>{meal.chefTip}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recipe Footer Actions */}
        <div className="recipe-modal-footer">
          <div className="macro-summary-inline">
            <span>Macros: </span>
            <strong>{meal.scaledProtein || meal.protein}g Protein</strong> • 
            <strong>{meal.scaledCarbs || meal.carbs}g Carbs</strong> • 
            <strong>{meal.scaledFat || meal.fat}g Fat</strong>
          </div>

          <div className="footer-btns">
            <button type="button" className="btn btn-secondary print-hide" onClick={handlePrint}>
              <Printer size={16} /> Print Recipe
            </button>
            
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done / Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
