import React, { useEffect, } from 'react';
import { View, Text, } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// styles
import { style } from './style';
import { useTheme } from '../../../context/ThemeContext';
import { setAuthToken } from '../../../api/API';
import Screen from '@/screen';
import Storage from '@/storage';

const SplashScreen = () => {

    const navigation = useNavigation();
    const { theme } = useTheme();
    const styles = style(theme);

    useEffect(() => {
        Storage.SecureStorage.getFromKeychain(Storage.SecureStorage.KeychainKeys.TOKEN).then((token) => {
            setAuthToken(token);
            setTimeout(() => {
                navigation.reset({
                    index: 0,
                    routes: [{ name: token ? Screen.name.Home : Screen.name.Login }]
                });
            }, 1000);
        }).catch((error) => {
            console.error("Error retrieving token from keychain:", error);
        })
    }, [])

    return (
        <View style={styles.container}>
            <Text>{"SPLASH"}</Text>
        </View>
    );
};

export default SplashScreen;
