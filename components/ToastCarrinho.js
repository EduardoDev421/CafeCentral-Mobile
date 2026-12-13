import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fecharAviso, useAviso } from '../lib/carrinho';

const c = { escuro: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const DURACAO = 3000;
const nativo = Platform.OS !== 'web';

export default function ToastCarrinho() {
  const aviso = useAviso();
  const [atual, setAtual] = useState(null);
  const anim = useRef(new Animated.Value(0)).current;
  const timer = useRef(null);

  const esconder = () => {
    clearTimeout(timer.current);
    Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: nativo }).start(() => {
      setAtual(null);
      fecharAviso();
    });
  };

  useEffect(() => {
    // ignora avisos antigos (por exemplo, ao voltar para a tela)
    if (!aviso || Date.now() - aviso.chave > 1000) return;

    setAtual(aviso);
    clearTimeout(timer.current);
    Animated.timing(anim, { toValue: 1, duration: 220, useNativeDriver: nativo }).start();
    timer.current = setTimeout(esconder, DURACAO);

    return () => clearTimeout(timer.current);
  }, [aviso?.chave]);

  if (!atual) return null;

  const { produto, qtd } = atual;

  return (
    <View style={s.area} pointerEvents="box-none">
      <Animated.View
        style={[
          s.toast,
          {
            opacity: anim,
            transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
          },
        ]}
      >
        <Image source={produto.img} style={s.imagem} contentFit="cover" />

        <View style={s.texto}>
          <View style={s.linhaTitulo}>
            <View style={s.check}><Text style={s.checkTexto}>✓</Text></View>
            <Text style={s.rotulo}>Adicionado ao carrinho</Text>
          </View>
          <Text style={s.nome} numberOfLines={1}>{produto.titulo}</Text>
          {qtd > 1 && <Text style={s.qtd}>{qtd} unidades no carrinho</Text>}
        </View>

        <Link href="/Carrinho" asChild>
          <TouchableOpacity style={s.botao} onPress={esconder} activeOpacity={0.8}>
            <Text style={s.botaoTexto}>Ver carrinho</Text>
          </TouchableOpacity>
        </Link>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  area: { position: 'absolute', left: 12, right: 12, bottom: 20, zIndex: 100, elevation: 10 },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    backgroundColor: c.escuro,
    borderWidth: 1,
    borderColor: c.douradoF,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  imagem: { width: 50, height: 50, borderRadius: 10, backgroundColor: c.borda },
  texto: { flex: 1 },
  linhaTitulo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  check: { width: 16, height: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: c.douradoF, borderRadius: 8 },
  checkTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 10, lineHeight: 12 },
  rotulo: { color: c.dourado, fontFamily: f.sansB, fontSize: 12 },
  nome: { color: c.creme, fontFamily: f.serifB, fontSize: 15, marginTop: 2 },
  qtd: { color: c.suave, fontFamily: f.sans, fontSize: 12, marginTop: 1 },
  botao: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: c.douradoF, borderRadius: 999 },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 12 },
});