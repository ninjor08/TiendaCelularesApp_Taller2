import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { encryptPassword } from '../utils/crypto';
import { s } from '../theme/styles';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onRegister = () => {
    if (!email || !password) {
      Alert.alert('Campos incompletos', 'Por favor completa email y contraseña.');
      return;
    }
    const encrypted = encryptPassword(password);
    console.log('--- REGISTER ---', { email, encrypted });
    Alert.alert('Registro', 'Usuario registrado. Revisa la consola (CMD).');
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Registrarse</Text>
      <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />
      <Pressable style={s.btn} onPress={onRegister}>
        <Text style={s.btnText}>REGISTRAR</Text>
      </Pressable>
    </View>
  );
}
