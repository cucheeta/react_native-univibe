import { StyleSheet } from "react-native";

export const optionStyles = (colors: any) => 
    StyleSheet.create({
    tarjet: {
        backgroundColor: colors.secondaryColor,
        borderRadius: 15,
        padding: 15,
        margin: 10,
        borderWidth: 1,
        borderColor: colors.principalColor
    },
    tarjetText : {
        flex: 1,
        backgroundColor: colors.principalBackground,
    },
    OptionWithmultipleComponents : {
        flexDirection : 'row',
        alignItems : 'center',
        width: '100%',
        justifyContent: 'space-between'
    }
})