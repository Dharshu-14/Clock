document.addEventListener('DOMContentLoaded', () => {
    // 1. Set the default theme on load
    setTheme('morning'); 
    
    // 2. Start the clock and date update
    setInterval(updateClock, 1000);
    // Call once immediately so there's no delay on load
    updateClock(); 
});

/**
 * Updates the time and date displays.
 */
function updateClock() {
    const now = new Date();

    // Time Formatting (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock-display').textContent = `${hours}:${minutes}:${seconds}`;

    // Date Formatting (Day, Month DD, YYYY)
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    
    document.getElementById('date-display').textContent = dateString;
}

/**
 * Changes the background and text color theme.
 * @param {string} theme - The name of the theme ('morning', 'afternoon', 'night').
 */
function setTheme(theme) {
    const body = document.getElementById('body');
    
    // Remove all existing theme classes
    body.className = ''; 
    
    // Add the new theme class
    body.classList.add(`${theme}-theme`);
    
    console.log(`Theme set to: ${theme}`);
}