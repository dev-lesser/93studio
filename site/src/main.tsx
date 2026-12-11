import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import './styles.css';
import {studioTheme} from './theme';
import {App} from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={studioTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
);
