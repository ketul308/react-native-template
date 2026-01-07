import { StyleSheet } from "react-native";
import { ThemeType } from "../../../context/ThemeContext";

export const style = (theme: ThemeType) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.background,
    },
});
