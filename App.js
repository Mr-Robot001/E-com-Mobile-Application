import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {Provider, useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {store} from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import {bootAuth} from './src/store/authSlice';
import {hydrateCart} from './src/store/cartSlice';
import {colors} from './src/utils/theme';

const Root = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(bootAuth());
    AsyncStorage.getItem('@lumetech_cart').then(raw => {
      if (raw) {
        try {
          dispatch(hydrateCart(JSON.parse(raw)));
        } catch {}
      }
    });
  }, [dispatch]);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.ink}
        translucent={false}
      />
      <AppNavigator />
    </>
  );
};

const App = () => (
  <Provider store={store}>
    <Root />
  </Provider>
);

export default App;
