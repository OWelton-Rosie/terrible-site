import { setupModal } from './modal.js';
import { setupPopup } from './popup.js';
import { setupRandomizer } from './randomise.js';
import { setupForm } from './form.js';
import { setupKeyboard } from './keyboard.js';
import { setupCursor } from './cursor.js';
import { setupFloaty } from './floaty.js';
import { setupTitle } from './title.js';
import { setupConfirmLoop } from './confirmLoop.js';
import { setupClipboardBlock } from './clipboard.js';

window.addEventListener('DOMContentLoaded', () => {
  setupModal();
  setupPopup();
  setupRandomizer();
  setupForm();
  setupKeyboard();
  setupCursor();
  setupFloaty();
  setupTitle();
  setupConfirmLoop();
  setupClipboardBlock();
});
