import React from 'react';
import { View, Text, Button } from 'react-native';

import { useTheme } from '../../../context/ThemeContext';
import { style } from './styles';
import { useHomeScreen } from './useHomeScreen';
import Storage from '@/storage';



const HomeScreen = ({ navigation }) => {
    const { theme, } = useTheme();
    const styles = style(theme);

    const { } = useHomeScreen();

    return (
        <View style={styles.container}>
            <Text>Welcome to Home Screen!</Text>
            <Button title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
            <Button title="Logout" onPress={() => {
                Storage.SecureStorage.clearKeychainKey();
            }} />
        </View>
    );
};

export default HomeScreen;
