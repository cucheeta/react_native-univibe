import { useTheme } from '@/context/themeContext';
import { StyleSheet, Text, View } from 'react-native';

export default function Tab() {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.principalBackground }]}>
      <Text style={{ color: colors.principalText }}>Tab Notifications</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});