import { useTheme } from '@/context/themeContext';
import { globalStyles } from '@/styles/global-styles';
import { optionStyles } from '@/styles/option-style';
import Head from 'expo-router/head';
import { Switch, Text, View } from 'react-native';

export default function DarkLightSwitch() {
  const {colors, theme, toggleTheme} = useTheme();
  const optionStyless = optionStyles(colors);
  const globlalStyless = globalStyles(colors);

  return (
    <View style={{flex: 1, backgroundColor: colors.principalBackground }}>
      <Head>
        <title>UniVibe</title>
      </Head>
      <View style={[optionStyless.tarjet]}>
        <View style={optionStyless.OptionWithmultipleComponents}>
        
        <Text style={globlalStyless.tittleText}>
          Modo oscuro
        </Text>
        
        <Switch 
          value={theme === "dark"} 
          onValueChange={toggleTheme} 
          trackColor={{ false: '#d3d3d3', true: colors.principalColor }}
          thumbColor={colors.white}
        />

        </View>
      </View>
    </View>
  );
}