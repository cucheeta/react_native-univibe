import { useTheme } from '@/context/themeContext';
import { cardStyles } from '@/styles/card-styles';
import { globalStyles } from '@/styles/global-styles';
import { router } from 'expo-router';
import Head from 'expo-router/head';
import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import Card from "../../components/Card";
import { ITEMS, ItemData } from '../../constants/ItemData';

// Función de filtrado exportada para poder testearla
export function filterItems(searchText: string, items: ItemData[]): ItemData[] {
  return items.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );
}

export default function Tab() {

  const [search, setSearch] = useState(ITEMS);

  const { colors } = useTheme();
  const globalStyless = globalStyles(colors);
  const cardStyless = cardStyles(colors);

  return (
    <View style={{ flex: 1, backgroundColor: colors.principalBackground }}>
      <Head>
        <title>UniVibe</title>
      </Head>
      <TextInput
        placeholder="Buscar por título..."
        placeholderTextColor={colors.secondaryText}
        onChangeText={(searchText = '') => {
          setSearch(filterItems(searchText, ITEMS));
        }}
        style={globalStyless.inputs}
      />
      <ScrollView>
        <View style={cardStyless.cardList}>
          {search.map((item, id) => (
            <Card
              key={id}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              date={item.date}
              colorImage={item.colorImage}
              onPress={() => router.push({
                pathname: '/TaskOpen',
                params: { id : id }  // Le pasamos el indice como parametro a TaskOpen
              })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}