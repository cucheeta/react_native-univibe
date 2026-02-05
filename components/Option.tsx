import { useTheme } from "@/context/themeContext";
import { globalStyles } from "@/styles/global-styles";
import { optionStyles } from "@/styles/option-style";
import { Text } from "@react-navigation/elements";
import { View } from "react-native";

interface OptionProps {
    text: string
};


export default function Option({ text }: OptionProps) {

    const { colors } = useTheme();
    const optionStyless = optionStyles(colors);
    const globalStyless = globalStyles(colors);

    return (
        <>
            <View style={optionStyless.tarjet}>
                <Text style={globalStyless.tittleText}>{text}</Text>
            </View>
        </>
    )
}

