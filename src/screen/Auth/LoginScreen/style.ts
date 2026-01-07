import { StyleSheet } from "react-native";
import { ThemeType } from "../../../context/ThemeContext";
import Utils from "@/utils";

export const style = (theme: ThemeType) => StyleSheet.create({
    flexOne: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.background,
    },
    viewRowCenter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: Utils.Scale.scaleFont(28),
        fontWeight: 'bold',
        color: theme.text,
    },
    input: {
        width: Utils.Scale.scaleWidth(300),
        height: Utils.Scale.scaleHeight(50),
        backgroundColor: '#333',
        color: theme.text,
        borderRadius: Utils.Scale.scaleWidth(10),
        paddingHorizontal: Utils.Scale.scaleWidth(15),
        marginVertical: Utils.Scale.scaleHeight(10),
    },
    button: {
        width: Utils.Scale.scaleWidth(300),
        height: Utils.Scale.scaleHeight(50),
        backgroundColor: '#007bff',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: Utils.Scale.scaleWidth(10),
        marginTop: Utils.Scale.scaleHeight(20),
    },
    buttonText: {
        color: theme.text,
        fontSize: Utils.Scale.scaleFont(18),
        fontWeight: 'bold',
    },
    buttonText2: {
        color: theme.text,
        fontSize: Utils.Scale.scaleFont(18),
        marginTop: Utils.Scale.scaleFont(16),
        fontWeight: 'bold',
    },
});
