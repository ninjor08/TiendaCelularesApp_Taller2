import React, { useState } from 'react';
import { View, SafeAreaView, Text, Pressable } from 'react-native';
import { CartProvider } from './src/context/CartContext';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import CartScreen from './src/screens/CartScreen';
import { s } from './src/theme/styles';

export default function App() {
  const [screen, setScreen] = useState('login');

  const renderScreen = () => {
    switch (screen) {
      case 'login': return <LoginScreen />;
      case 'register': return <RegisterScreen />;
      case 'products': return <ProductsScreen />;
      case 'cart': return <CartScreen />;
      default: return <LoginScreen />;
    }
  };

  const Tab = ({ label, to }) => (
    <Pressable onPress={() => setScreen(to)} style={s.navBtn}>
      <Text style={s.navBtnText}>{label}</Text>
    </Pressable>
  );

  return (
    <CartProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={s.navBar}>
          <Tab label="LOGIN" to="login" />
          <Tab label="REGISTER" to="register" />
          <Tab label="PRODUCTOS" to="products" />
          <Tab label="CARRITO" to="cart" />
        </View>
        <View style={{ flex: 1 }}>{renderScreen()}</View>
      </SafeAreaView>
    </CartProvider>
  );
}
