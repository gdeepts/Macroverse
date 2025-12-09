export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Format date to short format
 */
export const formatDateShort = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Get month name from index (0-11)
 */
export const getMonthName = (monthIndex) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
'July', 'August', 'September', 'October', 'November', 'December'
];
return months[monthIndex] || 'Unknown';
};
/**

Calculate total nutrients from daily entries
*/
export const calculateTotals = (dailyEntries) => {
return dailyEntries.reduce(
(totals, entry) => ({
calories: totals.calories + (entry.calories || 0),
protein: totals.protein + (entry.protein || 0),
carbs: totals.carbs + (entry.carbs || 0),
fats: totals.fats + (entry.fats || 0)
}),
{ calories: 0, protein: 0, carbs: 0, fats: 0 }
);
};

/**

Calculate average nutrients
*/
export const calculateAverages = (dailyEntries) => {
const totals = calculateTotals(dailyEntries);
const days = dailyEntries.length || 1;

return {
calories: Math.round(totals.calories / days),
protein: Math.round(totals.protein / days),
carbs: Math.round(totals.carbs / days),
fats: Math.round(totals.fats / days)
};
};

/**

Get today's date in ISO format (YYYY-MM-DD)
*/
export const getTodayISO = () => {
return new Date().toISOString().split('T')[0];
};

/**

Check if date is today
*/
export const isToday = (date) => {
const today = getTodayISO();
const checkDate = new Date(date).toISOString().split('T')[0];
return today === checkDate;
};

/**

Format number with commas
*/
export const formatNumber = (num) => {
return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**

Calculate macro percentages (caloric contribution)
*/
export const calculateMacroPercentages = (protein, carbs, fats) => {
const proteinCals = protein * 4;
const carbsCals = carbs * 4;
const fatsCals = fats * 9;
const totalCals = proteinCals + carbsCals + fatsCals;

if (totalCals === 0) return { protein: 0, carbs: 0, fats: 0 };
return {
protein: Math.round((proteinCals / totalCals) * 100),
carbs: Math.round((carbsCals / totalCals) * 100),
fats: Math.round((fatsCals / totalCals) * 100)
};
};
/**

Truncate text with ellipsis
*/
export const truncateText = (text, maxLength = 50) => {
if (text.length <= maxLength) return text;
return text.substring(0, maxLength) + '...';
};

/**

Debounce function for search/input delays
*/
export const debounce = (func, delay = 300) => {
let timeoutId;
return (...args) => {
clearTimeout(timeoutId);
timeoutId = setTimeout(() => func(...args), delay);
};
};

/**

Download blob as file
*/
export const downloadBlob = (blob, filename) => {
const url = window.URL.createObjectURL(blob);
const link = document.createElement('a');
link.href = url;
link.download = filename;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
window.URL.revokeObjectURL(url);
};

/**

Get greeting based on time of day
*/
export const getGreeting = () => {
const hour = new Date().getHours();
if (hour < 12) return 'Good morning';
if (hour < 18) return 'Good afternoon';
return 'Good evening';
};


