import { ITEMS } from '@/constants/ItemData';
import { useTheme } from '@/context/themeContext';
import { cardStyles } from '@/styles/card-styles';
import { globalStyles } from '@/styles/global-styles';
import { useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';
import { Image, Text, View } from 'react-native';

export default function TaskOpen() {
  const { colors } = useTheme();
  const cardStyless = cardStyles(colors);
  const globlalStyless = globalStyles(colors);

  const { id } = useLocalSearchParams(); //Recibimos el parametro index
  const item = ITEMS[Number(id)];

  return (
    <View style={[cardStyless.taskOpenContainer, { backgroundColor: colors.principalBackground }]}>
      <Head>
        <title>UniVibe</title>
      </Head>

      <Text style={[globlalStyless.principalText, cardStyless.title]}>{item.title}</Text>

      <View style={cardStyless.imageContainer}>
        <Image source={item.colorImage} style={cardStyless.largeImage} />
      </View>
      
      <Text style={[globlalStyless.tittleText, cardStyless.subtitle]}>{item.subtitle}</Text>

      <View style={[cardStyless.descriptionCard, { backgroundColor: colors.white }]}>
        <Text style={[cardStyless.secondaryText, cardStyless.descriptionText]}>{item.description}</Text>
      </View>

      <View style={[cardStyless.dateCard, { backgroundColor: colors.secondaryColor }]}>
        <Text style={[cardStyless.tittleText, cardStyless.dateLabel]}>Fecha de entrega</Text>
        <Text style={[globlalStyless.principalText, cardStyless.dateText]}>{item.date}</Text>
      </View>
    </View>
  );
}

