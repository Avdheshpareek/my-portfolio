
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Add global click sound effect
const clickSound = new Audio('/click.mp3');
document.addEventListener('click', () => {
  // Play sound from start on every click
  clickSound.currentTime = 0;
  clickSound.play();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
