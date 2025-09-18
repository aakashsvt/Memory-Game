import Experience from './Experience/Experience.js'
import TextHandler from './Experience/Utils/TextHandler.js' // adjust path if needed
import UIManager from './Experience/World/UIManager.js';

// prevent zoom
document.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=')) {
    e.preventDefault();
  }
});
document.addEventListener('wheel', function (e) {
  if (e.ctrlKey) e.preventDefault();
}, { passive: false });

// init experience
const experience = new Experience(document.querySelector('canvas.webgl'));
const uiManager = new UIManager()