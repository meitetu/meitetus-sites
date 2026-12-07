import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import { siteData } from '../data/siteData.js';
import { initUdSettings } from './udSettings.js';

initUdSettings();

const el = document.getElementById('errorMsg');
if (el) {
  const msgs = siteData.notFoundMessages;
  el.textContent = msgs[Math.floor(Math.random() * msgs.length)];
}
