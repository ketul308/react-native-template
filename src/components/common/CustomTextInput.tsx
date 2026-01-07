import React from 'react'
import { StyleSheet, TextInput, TextInputProps } from 'react-native'

import { ThemeType, useTheme } from '../../context/ThemeContext'
import Utils from '@/utils'

type Props = {
    value: string;
    placeholder?: string;
    onChangeText: (text: string) => void;
} & TextInputProps

const CustomTextInput = (props: Props) => {
    const { theme, } = useTheme();
    const style = styles(theme)
    return (
        <TextInput
            {...props}
            style={style.input}
            placeholder={props.placeholder}
            placeholderTextColor="#aaa"
            value={props.value}
            onChangeText={props.onChangeText}
        />
    )
}

const styles = (theme: ThemeType) => StyleSheet.create({
    input: {
        width: Utils.Scale.scaleWidth(300),
        height: Utils.Scale.scaleHeight(50),
        backgroundColor: '#999',
        color: theme.text,
        borderRadius: Utils.Scale.scaleWidth(10),
        paddingHorizontal: Utils.Scale.scaleWidth(15),
        marginVertical: Utils.Scale.scaleHeight(10),
    },
});

export default CustomTextInput