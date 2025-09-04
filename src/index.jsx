import React from 'react';
import ReactDOM from 'react-dom/client';

import './main.scss';
import router from './routes';
import { ColorModeProvider } from './context/color-mode-context';

const root = document.getElementById('root');

ReactDOM.createRoot(root).render(
  <ColorModeProvider>
    {router}
  </ColorModeProvider>
);