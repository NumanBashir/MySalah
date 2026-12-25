import { registerRootComponent } from 'expo';

import App from './App';
import { arabicFont } from './src/theme';

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `@font-face {
    font-family: "${arabicFont}";
    src: url("/fonts/NotoNaskhArabic-Medium.ttf") format("truetype");
    font-display: swap;
  }
  @media (display-mode: standalone) {
    #mysalah-tab-bar { margin-bottom: 12px; }
  }`;
  document.head.appendChild(style);
}

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
