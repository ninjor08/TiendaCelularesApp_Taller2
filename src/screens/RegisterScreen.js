import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, ScrollView } from 'react-native';
import { encryptPassword, decryptPassword } from '../utils/crypto';
import { s } from '../theme/styles';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [debug, setDebug] = useState(null);

  const onRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Campos incompletos', 'Por favor completa nombre, email y contraseña.');
      return;
    }
    const encrypted = encryptPassword(password);
    const decrypted = decryptPassword(encrypted);

    console.log('--- REGISTER ---', { name, email, plain: password, encrypted, decrypted });
    setDebug({ name, email, plain: password, encrypted, decrypted });
    Alert.alert('Registro', 'Datos enviados. Revisa la consola (CMD) y la pantalla.');
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Crear cuenta</Text>
      <TextInput style={s.input} placeholder="Nombre" value={name} onChangeText={setName} />
      <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Contraseña" secureTextEntry value={password} onChangeText={setPassword} />
      <Pressable style={s.btn} onPress={onRegister}>
        <Text style={s.btnText}>REGISTRARME</Text>
      </Pressable>

      {debug && (
        <ScrollView style={{ marginTop: 12, padding: 12, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 10 }}>
          <Text selectable style={{ fontFamily: 'monospace' }}>👤 Name: {debug.name}</Text>
          <Text selectable style={{ fontFamily: 'monospace' }}>📧 Email: {debug.email}</Text>
          <Text selectable style={{ fontFamily: 'monospace' }}>🔓 Plain: {debug.plain}</Text>
          <Text selectable style={{ fontFamily: 'monospace' }}>🔒 Encrypted: {debug.encrypted}</Text>
          <Text selectable style={{ fontFamily: 'monospace' }}>🔓 Decrypted: {debug.decrypted}</Text>
          <Pressable onPress={() => setDebug(null)} style={[s.btn, { marginTop: 8, backgroundColor: '#6b7280' }]}>
            <Text style={s.btnText}>Ocultar datos</Text>
          </Pressable>
        </ScrollView>
      )}
    </View>
  );
}
