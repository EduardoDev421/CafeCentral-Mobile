import { Image } from 'expo-image';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { icones } from '../constants/icones';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const MENU = [
  { id: 'inicio', texto: 'Início', href: '/' },
  { id: 'sobre', texto: 'Sobre Nós', href: '/Sobre' },
  { id: 'cardapio', texto: 'Cardápio', href: '/Cardapio' },
  { id: 'contato', texto: 'Contato', href: '/Contato' },
];

export default function Header({ ativo }) {
  const [aberto, setAberto] = useState(false);
  const { session } = useAuth();

  const sair = async () => {
    setAberto(false);
    try {
      await supabase.auth.signOut();
    } catch (erro) {
      console.warn('Erro ao sair:', erro);
    }
    router.replace('/Login'); // igual ao site: depois de sair, vai para o login
  };

  return (
    <View style={s.topo}>
      <View style={s.barra}>
        {/* Botão hambúrguer */}
        <TouchableOpacity
          style={s.botaoMenu}
          onPress={() => setAberto((v) => !v)}
          accessibilityLabel={aberto ? 'Fechar menu' : 'Abrir menu'}
        >
          <Text style={s.hamburguer}>{aberto ? '✕' : '☰'}</Text>
        </TouchableOpacity>

        {/* Logo */}
        <Link href="/" asChild>
          <TouchableOpacity onPress={() => setAberto(false)}>
            <Image
              source={require('../assets/images/cafe_central_logo_classic.png')}
              style={s.logo}
              contentFit="contain"
            />
          </TouchableOpacity>
        </Link>

        {/* Ícones */}
        <View style={s.icones}>
          {session ? (
            <TouchableOpacity onPress={sair} accessibilityLabel="Sair da conta" hitSlop={8}>
              <Image source={icones.sair} style={s.icone} contentFit="contain" />
            </TouchableOpacity>
          ) : (
            <Link href="/Login" asChild>
              <TouchableOpacity accessibilityLabel="Entrar">
                <Image source={icones.login} style={s.icone} contentFit="contain" />
              </TouchableOpacity>
            </Link>
          )}
          <Link href="/Carrinho" asChild>
            <TouchableOpacity><Image source={icones.carrinho} style={s.icone} contentFit="contain" /></TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* Menu que abre/fecha */}
      {aberto && (
        <View style={s.menu}>
          {MENU.map((m) => (
            <Link key={m.id} href={m.href} asChild onPress={() => setAberto(false)}>
              <TouchableOpacity
                style={StyleSheet.flatten([s.item, ativo === m.id && s.itemAtivo])}
              >
                <Text style={[s.texto, ativo === m.id && s.textoAtivo]}>{m.texto}</Text>
              </TouchableOpacity>
            </Link>
          ))}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  topo: { backgroundColor: '#AB886D', paddingHorizontal: 12, paddingVertical: 8 },
  barra: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  botaoMenu: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hamburguer: { color: '#FAF7F3', fontSize: 28 },
  logo: { width: 120, height: 60 },
  icones: { flexDirection: 'row', gap: 10, width: 66, justifyContent: 'flex-end' },
  icone: { width: 28, height: 28 },
  menu: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(250,247,243,0.3)',
    paddingTop: 4,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  itemAtivo: { borderLeftColor: '#E4AD76', backgroundColor: 'rgba(0,0,0,0.08)' },
  texto: { color: '#FAF7F3', fontFamily: 'PlayfairDisplay_700Bold', fontSize: 17 },
  textoAtivo: { color: '#E4AD76' },
});