import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Screen from '@/screen';
import Constants from '@/constants';

const Stack = createStackNavigator();


const AppNavigator = () => (
    <Stack.Navigator screenOptions={Constants.Common.screenOptions}>
        {/* AUTH */}
        <Stack.Screen name={Screen.name.Splash} component={Screen.Auth.SplashScreen} />
        <Stack.Screen name={Screen.name.Login} component={Screen.Auth.LoginScreen} />

        {/* APP */}
        <Stack.Screen name={Screen.name.Home} component={Screen.App.HomeScreen} />
    </Stack.Navigator>
);

export default AppNavigator;
