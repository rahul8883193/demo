/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Profile from './src/screens/Profile';
import Home from './src/screens/Home';
import TicTacToe from './src/screens/TicTacToe';
import Timer from './src/screens/Timer';
import Scroll from './src/screens/Scroll/Scroll';
import Captcha from './src/screens/Captch/Captcha';
import Test from './src/screens/Test/Test';
import FlatListTimer from './src/screens/flatlistTimer/FlatlistTimer';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName="FlatListTimer">
        <Stack.Screen
          name="Captcha"
          component={Captcha}
          options={{title: 'Captcha', headerShown: false}}
        />
        <Stack.Screen
          name="Scroll"
          component={Scroll}
          options={{title: 'Scroll', headerShown: false}}
        />
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{title: 'Profile', headerShown: false}}
        />
        <Stack.Screen name="Home" component={Home} options={{title: 'Home'}} />
        <Stack.Screen
          name="TicTacToe"
          component={TicTacToe}
          options={{title: 'Tic Tac Toe'}}
        />
        <Stack.Screen
          name="Timer"
          component={Timer}
          options={{title: 'Timer'}}
        />
        <Stack.Screen
          name="FlatListTimer"
          component={FlatListTimer}
          options={{title: 'Timer'}}
        />
        <Stack.Screen name="Test" component={Test} options={{title: 'Test'}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
