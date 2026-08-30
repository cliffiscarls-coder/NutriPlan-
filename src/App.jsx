import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PlannerForm from './components/PlannerForm';
import MealCard from './components/MealCard';
import NutritionSummary from './components/NutritionSummary';
import GmailReminderModal from './components/GmailReminderModal';
import MealRecipeModal from './components/MealRecipeModal';
import { validateInputs, calculateNutritionRequirements, generateMealPlan } from './utils/nutritionCalculator';
import { MORNING_MEALS, AFTERNOON_MEALS, NIGHT_MEALS } from './data/mealsData';
import { Sparkles, Utensils, Mail } from 'lucide-react';

export default function App() {
  // Theme state: dark or light mode
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('nutriplan_theme') || 'dark';
  });

  // Saved User Profile state (optional persistence so info isn't lost, without blocking mandatory registration screen)
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('nutriplan_user_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          gender: parsed.gender || 'male',
          weight: String(parsed.weight || '48'),
          age: String(parsed.age || '30'),
          goal: parsed.goal || 'maintain',
          activity: parsed.activity || 1.375,
          email: parsed.email || 'user@gmail.com',
          fullName: parsed.fullName || 'Alex Morgan'
        };
      } catch (e) {
        // fallback
      }
    }
    return {
      gender: 'male',
      weight: '48',
      age: '30',
      goal: 'maintain',
      activity: 1.375,
      email: 'alex@gmail.com',
      fullName: 'Alex Morgan'
    };
  });

  const [errors, setErrors] = useState({});

  // Selected indices state with localStorage persistence
  const [selectedIndices, setSelectedIndices] = useState(() => {
    const saved = localStorage.getItem('nutriplan_selected_indices');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          morning: typeof parsed.morning === 'number' ? parsed.morning : 0,
          afternoon: typeof parsed.afternoon === 'number' ? parsed.afternoon : 0,
          night: typeof parsed.night === 'number' ? parsed.night : 0
        };
      } catch (e) {
        // fallback
      }
    }
    return { morning: 0, afternoon: 0, night: 0 };
  });

  // Locked meal picks state with localStorage persistence
  const [lockedSlots, setLockedSlots] = useState(() => {
    const saved = localStorage.getItem('nutriplan_locked_slots');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          morning: Boolean(parsed.morning),
          afternoon: Boolean(parsed.afternoon),
          night: Boolean(parsed.night)
        };
      } catch (e) {
        // fallback
      }
    }
    return { morning: false, afternoon: false, night: false };
  });

  // Gmail Modal State
  const [gmailModalOpen, setGmailModalOpen] = useState(false);
  const [targetGmailMeal, setTargetGmailMeal] = useState(null);

  // Recipe Modal State
  const [recipeModalOpen, setRecipeModalOpen] = useState(false);
  const [selectedRecipeMeal, setSelectedRecipeMeal] = useState(null);

  // Calculated state
  const [nutritionInfo, setNutritionInfo] = useState(null);
  const [mealPlan, setMealPlan] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nutriplan_theme', theme);
  }, [theme]);

  // Calculate meal plan on mount and whenever formData changes
  useEffect(() => {
    const validation = validateInputs(formData);
    if (validation.isValid) {
      recalculatePlan(formData, selectedIndices);
    }
  }, [formData]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleFormChange = (field, value) => {
    const updatedForm = { ...formData, [field]: value };
    setFormData(updatedForm);
    localStorage.setItem('nutriplan_user_profile', JSON.stringify(updatedForm));

    const validation = validateInputs(updatedForm);
    setErrors(validation.errors);

    if (validation.isValid) {
      recalculatePlan(updatedForm, selectedIndices);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const validation = validateInputs(formData);
    setErrors(validation.errors);

    if (validation.isValid) {
      recalculatePlan(formData, selectedIndices);
      localStorage.setItem('nutriplan_user_profile', JSON.stringify(formData));
    }
  };

  const recalculatePlan = (profile, indices) => {
    const info = calculateNutritionRequirements(
      profile.age,
      profile.weight,
      profile.gender,
      profile.goal,
      profile.activity
    );
    setNutritionInfo(info);

    const plan = generateMealPlan(info.targetCalories, indices);
    setMealPlan(plan);
  };

  const handleToggleLock = (slot) => {
    setLockedSlots(prev => {
      const next = { ...prev, [slot]: !prev[slot] };
      localStorage.setItem('nutriplan_locked_slots', JSON.stringify(next));
      return next;
    });
  };

  const handleSwapMeal = (slot) => {
    if (lockedSlots[slot]) return;
    const nextIndices = {
      ...selectedIndices,
      [slot]: selectedIndices[slot] + 1
    };
    setSelectedIndices(nextIndices);
    localStorage.setItem('nutriplan_selected_indices', JSON.stringify(nextIndices));
    if (nutritionInfo) {
      const plan = generateMealPlan(nutritionInfo.targetCalories, nextIndices);
      setMealPlan(plan);
    }
  };

  const handleShuffleAll = () => {
    const nextIndices = {
      morning: lockedSlots.morning ? selectedIndices.morning : Math.floor(Math.random() * MORNING_MEALS.length),
      afternoon: lockedSlots.afternoon ? selectedIndices.afternoon : Math.floor(Math.random() * AFTERNOON_MEALS.length),
      night: lockedSlots.night ? selectedIndices.night : Math.floor(Math.random() * NIGHT_MEALS.length)
    };
    setSelectedIndices(nextIndices);
    localStorage.setItem('nutriplan_selected_indices', JSON.stringify(nextIndices));
    if (nutritionInfo) {
      const plan = generateMealPlan(nutritionInfo.targetCalories, nextIndices);
      setMealPlan(plan);
    }
  };

  const handleOpenGmailModal = (slotType, mealObj = null) => {
    setTargetGmailMeal(mealObj ? { ...mealObj, slotType } : null);
    setGmailModalOpen(true);
  };

  const handleOpenRecipeModal = (mealObj) => {
    setSelectedRecipeMeal(mealObj);
    setRecipeModalOpen(true);
  };

  const handleLoadSample = () => {
    const sample = {
      gender: 'male',
      weight: '48',
      age: '30',
      goal: 'maintain',
      activity: 1.375,
      email: 'alex@gmail.com',
      fullName: 'Alex Morgan'
    };
    setFormData(sample);
    setErrors({});
    const defaultIndices = {
      morning: lockedSlots.morning ? selectedIndices.morning : 0,
      afternoon: lockedSlots.afternoon ? selectedIndices.afternoon : 0,
      night: lockedSlots.night ? selectedIndices.night : 0
    };
    setSelectedIndices(defaultIndices);
    recalculatePlan(sample, defaultIndices);
    localStorage.setItem('nutriplan_user_profile', JSON.stringify(sample));
    localStorage.setItem('nutriplan_selected_indices', JSON.stringify(defaultIndices));
  };

  return (
    <div className="app-layout">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        userProfile={formData}
        onLoadSample={handleLoadSample}
      />

      {/* Gmail Reminder Modal */}
      {gmailModalOpen && mealPlan && (
        <GmailReminderModal
          isOpen={gmailModalOpen}
          onClose={() => setGmailModalOpen(false)}
          userProfile={formData}
          targetMeal={targetGmailMeal}
          fullPlan={mealPlan}
        />
      )}

      {/* Meal Recipe & Cooking Guide Modal */}
      {recipeModalOpen && selectedRecipeMeal && (
        <MealRecipeModal
          isOpen={recipeModalOpen}
          onClose={() => setRecipeModalOpen(false)}
          meal={selectedRecipeMeal}
        />
      )}

      {/* Main NutriPlan Page - Direct Access */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-banner">
          <div className="hero-content">
            <span className="hero-tag">
              <Sparkles size={14} /> AI-Powered 1-Day Nutrition
            </span>
            <h1 className="hero-title">
              Personalized 1-Day Meal Plan
            </h1>
            <p className="hero-subtitle">
              Calculated for {formData.gender === 'male' ? 'Male' : 'Female'}, {formData.weight} kg, and {formData.age} years old. Adjust your inputs below to instantly update your meal plan.
            </p>
          </div>
        </section>

        {/* Input & Form Section */}
        <section className="form-section">
          <PlannerForm 
            formData={formData}
            onChange={handleFormChange}
            onSubmit={handleFormSubmit}
            errors={errors}
            onQuickPreset={handleLoadSample}
          />
        </section>

        {/* Meal Plan Results Section */}
        {mealPlan && nutritionInfo && (
          <section className="results-section">
            {/* Total Calories & Macro Summary */}
            <NutritionSummary 
              planData={mealPlan}
              nutritionInfo={nutritionInfo}
              onShuffleAll={handleShuffleAll}
              onOpenGmailModal={handleOpenGmailModal}
              userProfile={formData}
              lockedSlots={lockedSlots}
            />

            {/* 1-Day Meal Breakdown Cards */}
            <div className="meal-cards-header">
              <h2 className="section-title">
                <Utensils className="section-title-icon" size={22} />
                Your 1-Day Meal Plan Breakdown
              </h2>
              <span className="section-badge">Click card to cook 👨‍🍳</span>
            </div>

            <div className="meal-cards-grid">
              {/* Morning Meal Card */}
              <MealCard 
                meal={mealPlan.morning}
                slotType="morning"
                slotLabel="Morning Meal (Breakfast)"
                isLocked={lockedSlots.morning}
                onToggleLock={handleToggleLock}
                onSwapMeal={handleSwapMeal}
                onSendGmail={handleOpenGmailModal}
                onOpenRecipe={handleOpenRecipeModal}
                altCount={MORNING_MEALS.length}
                currentIdx={selectedIndices.morning % MORNING_MEALS.length}
              />

              {/* Afternoon / Evening Meal Card */}
              <MealCard 
                meal={mealPlan.afternoon}
                slotType="afternoon"
                slotLabel="Afternoon Meal (Lunch)"
                isLocked={lockedSlots.afternoon}
                onToggleLock={handleToggleLock}
                onSwapMeal={handleSwapMeal}
                onSendGmail={handleOpenGmailModal}
                onOpenRecipe={handleOpenRecipeModal}
                altCount={AFTERNOON_MEALS.length}
                currentIdx={selectedIndices.afternoon % AFTERNOON_MEALS.length}
              />

              {/* Night Meal Card */}
              <MealCard 
                meal={mealPlan.night}
                slotType="night"
                slotLabel="Night Meal (Dinner)"
                isLocked={lockedSlots.night}
                onToggleLock={handleToggleLock}
                onSwapMeal={handleSwapMeal}
                onSendGmail={handleOpenGmailModal}
                onOpenRecipe={handleOpenRecipeModal}
                altCount={NIGHT_MEALS.length}
                currentIdx={selectedIndices.night % NIGHT_MEALS.length}
              />
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} NutriPlan Daily Meal Planner. Direct access enabled.</p>
        </div>
      </footer>
    </div>
  );
}
