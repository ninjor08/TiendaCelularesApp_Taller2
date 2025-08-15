import React from 'react';
import { View, Text, FlatList, Image, Pressable } from 'react-native';
import { PRODUCTS } from '../utils/products';
import { money } from '../utils/format';
import { useCart } from '../context/CartContext';
import { s } from '../theme/styles';

export default function ProductsScreen() {
  const { add } = useCart();

  return (
    <View style={s.screen}>
      <Text style={s.title}>Productos (mock)</Text>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={s.card}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Image source={{ uri: item.image }} style={{ width: 72, height: 72, borderRadius: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={s.cardTitle}>{item.name}</Text>
                <Text style={s.cardPrice}>{money(item.price)}</Text>
              </View>
            </View>
            <Pressable style={[s.btn, { marginTop: 12, alignSelf: 'flex-end' }]} onPress={() => add(item)}>
              <Text style={s.btnText}>Agregar al carrito</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
