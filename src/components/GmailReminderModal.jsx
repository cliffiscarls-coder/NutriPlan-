import React, { useState } from 'react';
import { Mail, Bell, CheckCircle2, Send, X, ExternalLink } from 'lucide-react';

export default function GmailReminderModal({ isOpen, onClose, userProfile, targetMeal, fullPlan }) {
  if (!isOpen) return null;

  const email = userProfile?.email || 'user@gmail.com';
  const name = userProfile?.fullName || 'Health Enthusiast';

  const [selectedSlot, setSelectedSlot] = useState(targetMeal ? targetMeal.slotType : 'all');
  const [sentNotice, setSentNotice] = useState(false);

  // Generate Motivational Email Content
  const getEmailContent = () => {
    let subject = '';
    let body = '';

    if (selectedSlot === 'morning' || (targetMeal && targetMeal.slotType === 'morning')) {
      const meal = fullPlan.morning;
      subject = `🥞 NutriPlan Motivation: Rise & Shine, ${name}! Your Morning Meal is Ready!`;
      body = `Hi ${name},\n\nGood morning! Today is a fresh start to fuel your body and reach your physical profile goals.\n\n` +
        `Your Morning Meal Schedule (${meal.time}):\n` +
        `-----------------------------------------\n` +
        `🍽️ Meal: ${meal.title}\n` +
        `🔥 Calories: ${meal.scaledCalories} kcal\n` +
        `💪 Protein: ${meal.scaledProtein}g | Carbs: ${meal.scaledCarbs}g | Fat: ${meal.scaledFat}g\n\n` +
        `Key Ingredients:\n` + meal.items.map(item => `  • ${item}`).join('\n') + `\n\n` +
        `Motivational Tip: Consistency is the key to progress! Enjoy your waffles/breakfast and start your day strong!\n\n` +
        `Best regards,\nYour NutriPlan AI Assistant`;
    } else if (selectedSlot === 'afternoon' || (targetMeal && targetMeal.slotType === 'afternoon')) {
      const meal = fullPlan.afternoon;
      subject = `🍗 NutriPlan Power Lunch: Fuel Up, ${name}!`;
      body = `Hi ${name},\n\nTime for your mid-day recharge!\n\n` +
        `Your Afternoon Meal Schedule (${meal.time}):\n` +
        `-----------------------------------------\n` +
        `🍽️ Meal: ${meal.title}\n` +
        `🔥 Calories: ${meal.scaledCalories} kcal\n` +
        `💪 Protein: ${meal.scaledProtein}g | Carbs: ${meal.scaledCarbs}g | Fat: ${meal.scaledFat}g\n\n` +
        `Key Ingredients:\n` + meal.items.map(item => `  • ${item}`).join('\n') + `\n\n` +
        `Motivational Tip: Keep pushing! Your body is utilizing every nutrient to build strength and energy.\n\n` +
        `Best regards,\nYour NutriPlan AI Assistant`;
    } else if (selectedSlot === 'night' || (targetMeal && targetMeal.slotType === 'night')) {
      const meal = fullPlan.night;
      subject = `🥩 NutriPlan Evening Reward: Delicious Dinner Awaits, ${name}!`;
      body = `Hi ${name},\n\nYou did amazing today! Time to wrap up your daily meal plan with a satisfying dinner.\n\n` +
        `Your Night Meal Schedule (${meal.time}):\n` +
        `-----------------------------------------\n` +
        `🍽️ Meal: ${meal.title}\n` +
        `🔥 Calories: ${meal.scaledCalories} kcal\n` +
        `💪 Protein: ${meal.scaledProtein}g | Carbs: ${meal.scaledCarbs}g | Fat: ${meal.scaledFat}g\n\n` +
        `Key Ingredients:\n` + meal.items.map(item => `  • ${item}`).join('\n') + `\n\n` +
        `Motivational Tip: Relax and enjoy your dinner. Rest well tonight for recovery!\n\n` +
        `Best regards,\nYour NutriPlan AI Assistant`;
    } else {
      // Full Day Overview
      subject = `🥗 NutriPlan Daily Motivation & Meal Schedule for ${name}`;
      body = `Hi ${name},\n\nHere is your full 1-Day Personalized Meal Plan Motivation (${fullPlan.totalCalories} total kcal):\n\n` +
        `1. MORNING (${fullPlan.morning.time}): ${fullPlan.morning.title} (${fullPlan.morning.scaledCalories} kcal)\n` +
        `2. AFTERNOON (${fullPlan.afternoon.time}): ${fullPlan.afternoon.title} (${fullPlan.afternoon.scaledCalories} kcal)\n` +
        `3. NIGHT (${fullPlan.night.time}): ${fullPlan.night.title} (${fullPlan.night.scaledCalories} kcal)\n\n` +
        `Total Macros: ${fullPlan.totalProtein}g Protein | ${fullPlan.totalCarbs}g Carbs | ${fullPlan.totalFat}g Fat\n\n` +
        `Stay disciplined and crush your daily nutrition goal!\n\n` +
        `Best regards,\nYour NutriPlan AI Assistant`;
    }

    return { subject, body };
  };

  const { subject, body } = getEmailContent();

  const handleOpenGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
    setSentNotice(true);
  };

  const handleTriggerBrowserNotification = () => {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification(subject, {
          body: `Reminder for ${email}: Check your 1-day meal plan to stay motivated!`,
          icon: '🥗'
        });
        setSentNotice(true);
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification(subject, {
              body: `Reminder for ${email}: Check your 1-day meal plan to stay motivated!`,
              icon: '🥗'
            });
            setSentNotice(true);
          }
        });
      }
    } else {
      setSentNotice(true);
    }
  };

  return (
    <div className="registration-overlay">
      <div className="registration-card glass-panel modal-wide">
        <div className="modal-top-bar">
          <div className="modal-title-group">
            <Mail className="modal-title-icon" size={22} />
            <div>
              <h3 className="modal-heading">Gmail Motivational Reminder</h3>
              <p className="modal-subheading">Send instant motivational meal alerts directly to <strong>{email}</strong></p>
            </div>
          </div>
          <button type="button" className="btn-icon-action" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {sentNotice && (
          <div className="sent-success-banner">
            <CheckCircle2 size={18} />
            <span>Motivational email notification dispatched to <strong>{email}</strong>! Check your inbox or browser alerts.</span>
          </div>
        )}

        {/* Meal Slot Selector */}
        <div className="reminder-slot-selector">
          <button
            type="button"
            className={`slot-tab ${selectedSlot === 'all' ? 'active' : ''}`}
            onClick={() => { setSelectedSlot('all'); setSentNotice(false); }}
          >
            🥗 Full Day Plan
          </button>
          <button
            type="button"
            className={`slot-tab ${selectedSlot === 'morning' ? 'active' : ''}`}
            onClick={() => { setSelectedSlot('morning'); setSentNotice(false); }}
          >
            🥞 Morning (Waffles)
          </button>
          <button
            type="button"
            className={`slot-tab ${selectedSlot === 'afternoon' ? 'active' : ''}`}
            onClick={() => { setSelectedSlot('afternoon'); setSentNotice(false); }}
          >
            🍗 Afternoon (Chicken/Peas)
          </button>
          <button
            type="button"
            className={`slot-tab ${selectedSlot === 'night' ? 'active' : ''}`}
            onClick={() => { setSelectedSlot('night'); setSentNotice(false); }}
          >
            🥩 Night (Pork/Carrots)
          </button>
        </div>

        {/* Email Preview Box */}
        <div className="email-preview-box">
          <div className="email-header-line">
            <span className="field-label">To:</span>
            <span className="field-val highlight-email">{email}</span>
          </div>
          <div className="email-header-line">
            <span className="field-label">Subject:</span>
            <span className="field-val">{subject}</span>
          </div>
          <div className="email-body-preview">
            <pre>{body}</pre>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="modal-footer-actions">
          <button 
            type="button" 
            className="btn btn-primary btn-gmail" 
            onClick={handleOpenGmail}
          >
            <Send size={18} />
            <span>Send & Open in Gmail</span>
            <ExternalLink size={14} />
          </button>

          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={handleTriggerBrowserNotification}
          >
            <Bell size={18} />
            <span>Trigger Desktop Alert</span>
          </button>

          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
