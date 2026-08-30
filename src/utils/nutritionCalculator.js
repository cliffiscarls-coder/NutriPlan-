import { MORNING_MEALS, AFTERNOON_MEALS, NIGHT_MEALS } from '../data/mealsData';

/**
 * Validates age, weight, and gender strictly.
 * - Age must be between 10 and 100
 * - Weight must be between 30 and 200 (kg)
 * - Gender must be 'male' or 'female'
 * - Boolean or invalid string inputs are strictly disallowed.
 */
export function validateInputs({ age, weight, gender }) {
  const errors = {};

  // Check gender
  if (!gender || (gender !== 'male' && gender !== 'female')) {
    errors.gender = 'Please select a valid gender (Male or Female).';
  }

  // Check age: must not be boolean, must be valid number between 10 and 100
  if (typeof age === 'boolean' || age === true || age === false) {
    errors.age = 'Boolean numbers or values are not allowed. Enter a number between 10 and 100.';
  } else {
    const ageNum = Number(age);
    if (isNaN(ageNum) || !Number.isInteger(ageNum)) {
      errors.age = 'Age must be a valid whole number (no decimals or text).';
    } else if (ageNum < 10 || ageNum > 100) {
      errors.age = 'Age must be between 10 and 100 years old.';
    }
  }

  // Check weight: must not be boolean, must be number between 30 and 200
  if (typeof weight === 'boolean' || weight === true || weight === false) {
    errors.weight = 'Boolean numbers or values are not allowed. Enter a weight between 30 and 200 kg.';
  } else {
    const weightNum = Number(weight);
    if (isNaN(weightNum)) {
      errors.weight = 'Weight must be a valid numeric value.';
    } else if (weightNum < 30 || weightNum > 200) {
      errors.weight = 'Weight must be between 30 kg and 200 kg.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Calculates BMR using Mifflin-St Jeor formula
 */
export function calculateNutritionRequirements(age, weight, gender, goal = 'maintain', activity = 1.375) {
  const ageNum = Number(age);
  const weightNum = Number(weight);
  
  const heightCm = gender === 'male' ? 175 : 162;
  const genderOffset = gender === 'male' ? 5 : -161;
  const bmr = Math.round((10 * weightNum) + (6.25 * heightCm) - (5 * ageNum) + genderOffset);

  let tdee = Math.round(bmr * activity);

  if (goal === 'weight_loss') {
    tdee = Math.round(tdee * 0.85);
  } else if (goal === 'muscle_gain') {
    tdee = Math.round(tdee * 1.15);
  }

  tdee = Math.max(tdee, 1200);

  return {
    bmr,
    tdee,
    targetCalories: tdee
  };
}

/**
 * Selects 3 meals scaled to meet user's TDEE target.
 */
export function generateMealPlan(targetCalories, selectedIndices = { morning: 0, afternoon: 0, night: 0 }) {
  const morningBase = MORNING_MEALS[selectedIndices.morning % MORNING_MEALS.length];
  const afternoonBase = AFTERNOON_MEALS[selectedIndices.afternoon % AFTERNOON_MEALS.length];
  const nightBase = NIGHT_MEALS[selectedIndices.night % NIGHT_MEALS.length];

  const totalBaseCalories = morningBase.calories + afternoonBase.calories + nightBase.calories;
  const scale = targetCalories / totalBaseCalories;

  const scaleMeal = (meal) => ({
    ...meal,
    scaledCalories: Math.round(meal.calories * scale),
    scaledProtein: Math.round(meal.protein * scale),
    scaledCarbs: Math.round(meal.carbs * scale),
    scaledFat: Math.round(meal.fat * scale),
    scaledFiber: Math.round(meal.fiber * scale)
  });

  const morning = scaleMeal(morningBase);
  const afternoon = scaleMeal(afternoonBase);
  const night = scaleMeal(nightBase);

  const totalCalories = morning.scaledCalories + afternoon.scaledCalories + night.scaledCalories;
  const totalProtein = morning.scaledProtein + afternoon.scaledProtein + night.scaledProtein;
  const totalCarbs = morning.scaledCarbs + afternoon.scaledCarbs + night.scaledCarbs;
  const totalFat = morning.scaledFat + afternoon.scaledFat + night.scaledFat;

  return {
    morning,
    afternoon,
    night,
    totalCalories,
    totalProtein,
    totalCarbs,
    totalFat,
    targetCalories
  };
}
