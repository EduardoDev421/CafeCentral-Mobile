import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Footer() {
  return (
    <View style={s.rodape}>
      <Text style={s.texto}>© 2026 Café Central. Todos os Direitos Reservados</Text>
      <Link href="/Contato" style={s.link}>Entre em Contato</Link>
    </View>
  );
}

const s = StyleSheet.create({
  rodape: { backgroundColor: '#202427', padding: 16, alignItems: 'center', gap: 6 },
  texto: { color: '#fff', fontFamily: 'Inter_400Regular', fontSize: 12, textAlign: 'center' },
  link: { color: '#E4AD76', fontFamily: 'Inter_400Regular', fontSize: 12 },
});