import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { encryptPassword, decryptPassword } from '../utils/crypto';
import { s } from '../theme/styles';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = () => {
    if (!email || !password) {
      Alert.alert('Campos incompletos', 'Por favor completa email y contraseña.');
      return;
    }
    const encrypted = encryptPassword(password);
    const decrypted = decryptPassword(encrypted);
    console.log('--- LOGIN ---', { email, plain: password, encrypted, decrypted });
    Alert.alert('Login', 'Datos enviados. Revisa la consola (CMD).');
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Iniciar sesión</Text>
      <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />
      <Pressable style={s.btn} onPress={onLogin}>
        <Text style={s.btnText}>INGRESAR</Text>
      </Pressable>
    </View>
  );
}
