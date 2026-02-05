import { useTheme } from '@/context/themeContext';
import { cardStyles } from '@/styles/card-styles';
import { Image, Pressable, Text, View } from 'react-native';

interface CardProps {
  title: string;
  subtitle: string;
  description: string;
  date: string;
  colorImage: any;
  onPress?: () => void; 
}

export default function Card({ title, subtitle, description, date, colorImage, onPress }: CardProps) {  // ← AÑADE onPress AQUÍ
  const { colors } = useTheme();
  const cardStyless = cardStyles(colors);

  return (
    <Pressable style={cardStyless.cardComplete} onPress={onPress}>
      <View style={cardStyless.cardItemsTittle}>
        <View style={cardStyless.cardTittleSub}>
          <Text style={cardStyless.tittleText}>{title}</Text>
          <Text style={cardStyless.secondaryText}>{subtitle}</Text>
        </View>
        <View style={cardStyless.cardImageDate}>
          <Image source={colorImage} style={cardStyless.cardImage} />
          <Text style={cardStyless.secondaryText}>{date}</Text>
        </View>
      </View>
      <Text style={cardStyless.secondaryText}>{description}</Text>
    </Pressable>
  );
}