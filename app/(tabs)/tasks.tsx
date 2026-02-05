import { useTheme } from '@/context/themeContext';
import { cardStyles } from '@/styles/card-styles';
import { globalStyles } from '@/styles/global-styles';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import Card from "../../components/Card";
import { ITEMS } from '../../constants/ItemData';

export default function Tab() {

  const [search, setSearch] = useState(ITEMS);

  const { colors } = useTheme(); 
  const globalStyless = globalStyles(colors);
  const cardStyless = cardStyles(colors);

  return (
    <View style={{ flex: 1, backgroundColor: colors.principalBackground }}>
      <TextInput
        placeholder="Buscar por título..."
        placeholderTextColor={colors.secondaryText}
        onChangeText={(searchText = '') => {
          const filteredItems = ITEMS.filter(item =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
          );
          setSearch(filteredItems);
        }}
        style={globalStyless.inputs}
      />
      <ScrollView>
        <View style={cardStyless.cardList}>
          {search.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              subtitle={item.subtitle}
              description={item.description}
              date={item.date}
              colorImage={item.colorImage}
              onPress={() => router.push({
                pathname: '/TaskOpen',
                params: { index: index }  // Le pasamos el indice como parametro a TaskOpen
              })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}