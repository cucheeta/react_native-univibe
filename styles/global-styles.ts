import { StyleSheet } from "react-native";


export const globalStyles = (colors: any) =>
    StyleSheet.create({
    principalText: {
        color: colors.principalText,
        fontSize: 26,
        fontFamily: 'PaytoneOne'
    },

    tittleText: {
        fontSize: 18,
        fontFamily: 'Inter',
        color: colors.principalText
    },

    secondaryText: {
        fontSize: 12,
        fontFamily: 'Roboto',
        color: colors.secondaryText
    },

    inputs: {
        margin: 10,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        color: colors.principalText
    },

    versionText: {
        textAlign: 'center',
        paddingBottom: 20,
        color : colors.principalText
    }

});