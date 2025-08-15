import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { s } from '../theme/styles';

export default function ProductsScreen({ navigation }) {
  const products = [
    { id: 1, name: 'iPhone 14', price: 999 },
    { id: 2, name: 'Samsung Galaxy S23', price: 899 },
    { id: 3, name: 'Xiaomi 13 Pro', price: 699 },
  ];

  return (
    <View style={s.screen}>
      <Text style={s.title}>Lista de Productos</Text>
      {products.map((p) => (
        <View key={p.id} style={s.product}>
          <Text>{p.name} - ${p.price}</Text>
          <Pressable style={s.btn} onPress={() => navigation.navigate('Carrito', { product: p })}>
            <Text style={s.btnText}>Agregar al carrito</Text>
          </Pressable>
        </View>
      ))}
    </View>
  );
}
