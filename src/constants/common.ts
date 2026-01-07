import { Platform } from "react-native";

const isAndroid = Platform.OS === 'android';
const isIos = Platform.OS === 'ios';

const languages = {
    english: "en",
    spanish: "sp",
}

const screenOptions = {
    gestureEnabled: true,
    gestureDirection: 'horizontal',
    animation: 'slide_from_right',
    headerShown: false,
}

const Common = {
    languages,
    screenOptions,
    isAndroid,
    isIos,
}

export default Common;