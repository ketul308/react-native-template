import './src/utils/i18n';
import React from 'react';
import { Provider } from 'react-redux';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/context/ThemeContext';
import { store } from '@/redux/store';

const App = () => (
  <Provider store={store}>
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  </Provider>
);

export default App;
