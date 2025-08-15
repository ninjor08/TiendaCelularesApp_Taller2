import React from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { useCart } from '../context/CartContext';
import { money } from '../utils/format';
import { s, colors } from '../theme/styles';

export default function CartScreen() {
  const { items, total, inc, dec, remove, clear } = useCart();

  return (
    <View style={s.screen}>
      <Text style={s.title}>Carrito de compras</Text>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        ListEmptyComponent={<Text style={s.muted}>Tu carrito está vacío.</Text>}
        contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <View style={s.card}>
            <View style={s.rowBetween}>
              <Text style={s.cardTitle}>{item.name} <Text style={{ color: '#6b7280' }}>x {item.qty}</Text></Text>
              <Text style={s.cardPrice}>{money(item.price * item.qty)}</Text>
            </View>
            <View style={[s.rowBetween, { marginTop: 12 }]}>
              <View style={[s.row, { gap: 8 }]}>
                <Pressable style={[s.btnSm]} onPress={() => dec(item.id)}><Text style={s.btnText}>−</Text></Pressable>
                <Pressable style={[s.btnSm]} onPress={() => inc(item.id)}><Text style={s.btnText}>+</Text></Pressable>
              </View>
              <Pressable style={[s.btnDanger]} onPress={() => remove(item.id)}>
                <Text style={s.btnText}>Quitar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <Text style={s.total}>Total: {money(total)}</Text>
      <Pressable style={[s.btn, { backgroundColor: '#6b7280' }]} onPress={clear}>
        <Text style={s.btnText}>Vaciar carrito</Text>
      </Pressable>
    </View>
  );
}
