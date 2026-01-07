import React, { useEffect, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import { DarkTheme, DefaultTheme, NavigationContainer, } from '@react-navigation/native';

// CONTEXT
import { Theme, useTheme } from '../context/ThemeContext';
import Constants from '@/constants';

// NAVIGATION
import AppNavigator from './AppNavigator';

// COMPONENTS
import Components from '@/components';


const RootNavigator = () => {

    const { theme, } = useTheme();
    const style = useMemo(() => styles(theme), [theme.mode]);

    useEffect(() => {
        theme.background && Constants.Common.isAndroid && SystemNavigationBar.setNavigationColor(theme.background);
    }, [theme.mode]);

    return (
        <NavigationContainer theme={theme.mode == Theme.DARK ? DarkTheme : DefaultTheme}>
            <Components.Common.CustomStatusBar theme={theme} />
            <SafeAreaView style={style.container}>
                <AppNavigator />
            </SafeAreaView>
        </NavigationContainer>
    );
};

const styles = (theme) => StyleSheet.create({
    container: {
        backgroundColor: theme.background,
        flex: 1,
    },
})

export default RootNavigator;
