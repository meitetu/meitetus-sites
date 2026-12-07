import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import { renderAllPanels } from './render.js';
import { initUdSettings } from './udSettings.js';
import { initInteractions } from './interactions.js';

renderAllPanels();
initUdSettings();
initInteractions();
