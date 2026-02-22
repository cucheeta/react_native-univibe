import Option from '@/components/Option';
import { useTheme } from '@/context/themeContext';
import { globalStyles } from '@/styles/global-styles';
import { optionStyles } from '@/styles/option-style';
import { router } from 'expo-router';
import Head from 'expo-router/head';
import { Pressable, Text, View } from 'react-native';
import packageV from '../../package.json';

export default function Tab() {
  const { colors } = useTheme();
  const optionStyless = optionStyles(colors);
  const globalStyless = globalStyles(colors);
  const versionNumber = packageV.version;
  
  return (
    <View style={optionStyless.tarjetText}>
      <Head>
        <title>UniVibe</title>
      </Head>
      <Option text='Profile and Privacity'/>

      <Pressable onPress={() => router.push('/DarkLightSwitch')}>
        <Option text='Theme' />
      </Pressable>
      
      <Text style={globalStyless.versionText}>App Version: {versionNumber}</Text>
    </View>
  );
}
