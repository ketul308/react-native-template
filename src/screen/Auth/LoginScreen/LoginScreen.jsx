import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, Button } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

// styles
import { style } from './style';
import { useTheme } from '../../../context/ThemeContext';

// utilities
import { STRINGS } from '../../../utils/locales/strings';

// API
import { loginUser } from '../../../api/auth/authApi';

// components
import CustomTextInput from '../../../components/common/CustomTextInput';
import Constants from '@/constants';
import Utils from '@/utils';
import Screen from '@/screen';
import ListVertical from '@/components/common/ListVertical';
import authThunks from '@/redux/slice/auth/authThunks';
import { setToken } from '@/redux/slice/auth/authSlice';
import { useAppDispatch } from '@/redux/store/hooks';

const LoginScreen = () => {

    const DATA = [
        {
            title: "1 Item",
        },
        {
            title: "2 Item",
        },
        {
            title: "3 Item",
        },
        {
            title: "4 Item",
        },
    ];

    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useAppDispatch();

    const { theme, toggleTheme } = useTheme();
    const styles = style(theme);

    const [username, setUsername] = useState('emilys');
    const [password, setPassword] = useState('emilyspass');

    const handleLogin = useCallback(async () => {
        console.log('aaaaaa ', (authThunks.loginThunk()));

        // dispatch(setToken(authThunks.loginThunk()).payload);
        // const userdata = await loginUser(username, password);
        // if (userdata) {
        //     navigation.reset({
        //         index: 0,
        //         routes: [{ name: Screen.name.Home }],
        //     });
        // }
    }, [username, password]);

    return (
        <View style={styles.flexOne}>
            <View style={styles.container}>
                <View style={styles.viewRowCenter}>
                    <Button title='English' onPress={() => Utils.i18n.changeLanguage(Constants.Common.languages.english)} />
                    <Button title='Spanish' onPress={() => Utils.i18n.changeLanguage(Constants.Common.languages.spanish)} />
                </View>

                <Text
                    sharedTransitionTag='123'
                    style={styles.title}
                >
                    {t(STRINGS.welcome)}
                </Text>

                <Button title={"Theme"} onPress={() => toggleTheme()} />
                <Animated.View entering={FadeInDown.duration(1000)}>
                    <CustomTextInput
                        onChangeText={setUsername}
                        value={username}
                        placeholder={t(STRINGS.username)}
                    />
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(200).duration(500)}>
                    <CustomTextInput
                        placeholder={t(STRINGS.password)}
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setPassword}
                    />
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(400).duration(500)}>
                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>{t(STRINGS.login)}</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>

            <ListVertical
                data={DATA}
                renderItem={({ item }) => {
                    return (
                        <Text>{item.title}</Text>
                    )
                }}
            />
        </View>
    );
};

export default LoginScreen;
