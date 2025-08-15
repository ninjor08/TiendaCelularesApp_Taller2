import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { s } from '../theme/styles';

export default function CartScreen({ route }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (route.params?.product) {
      setCart((prev) => [...prev, route.params.product]);
    }
  }, [route.params]);

  return (
    <View style={s.screen}>
      <Text style={s.title}>Carrito de Compras</Text>
      {cart.length === 0 ? (
        <Text>No hay productos en el carrito.</Text>
      ) : (
        cart.map((item, index) => (
          <View key={index} style={s.cartItem}>
            <Text>{item.name}</Text>
            <Text>${item.price}</Text>
          </View>
        ))
      )}
    </View>
  );
}
