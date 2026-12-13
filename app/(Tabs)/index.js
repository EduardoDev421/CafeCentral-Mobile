import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import ToastCarrinho from '../../components/ToastCarrinho';
import { PRODUTOS } from '../../constants/cardapio';
import { icones } from '../../constants/icones';
import { adicionar } from '../../lib/carrinho';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#412D1C', escuro: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const DIFERENCIAIS = [
  { svg: icones.folhaCafe, titulo: 'Cafés Especiais', texto: 'Sabor incomparável' },
  { svg: icones.xicara, titulo: 'Ambiente Aconchegante', texto: 'Perfeito para todos os momentos' },
  { svg: icones.moedor, titulo: 'Qualidade Garantida', texto: 'Sempre o melhor para você' },
];

const VIEW_RANKING = 'produtos_destaque';
const TOTAL_DESTAQUES = 4;
const DESTAQUES_PADRAO = [1, 2, 4, 7];

const completar = (lista) => {
  const usados = new Set(lista.map((p) => p.id));
  const extras = DESTAQUES_PADRAO.map((id) => PRODUTOS.find((p) => p.id === id)).filter((p) => p && !usados.has(p.id));
  return [...lista, ...extras].slice(0, TOTAL_DESTAQUES);
};

export default function Index() {
  const { width } = useWindowDimensions();
  const alturaHero = Math.round(width * 1.95);

  const [destaques, setDestaques] = useState(() => completar([]));

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      (async () => {
        const { data, error } = await supabase
          .from(VIEW_RANKING)
          .select('produto_id, total')
          .order('total', { ascending: false })
          .limit(TOTAL_DESTAQUES);
        if (error) console.log('Erro ao buscar ranking:', error.message);

        const ranking = (data ?? [])
          .map((r) => PRODUTOS.find((p) => String(p.id) === String(r.produto_id)))
          .filter(Boolean);

        if (ativo) setDestaques(completar(ranking));
      })();

      return () => {
        ativo = false;
      };
    }, [])
  );

  const preco = (v) => `R$ ${Number(v).toFixed(2).replace('.', ',')}`;

  return (
    <View style={{ flex: 1, backgroundColor: c.fundo }}>
      <ScrollView style={s.tela}>
        <Header ativo="inicio" />

        <View style={[s.hero, { height: alturaHero }]}>
          <Image
            source={require('../../assets/images/Backgroundinicial.png')}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="bottom"
          />
          <LinearGradient
            colors={[c.fundo, 'rgba(65,45,28,0.85)', 'rgba(65,45,28,0)']}
            locations={[0, 0.4, 0.7]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={s.heroTexto}>
            <Text style={s.boasVindas}>Bem-vindo ao Café Central</Text>
            <Text style={s.heroTitulo}>Mais que café,</Text>
            <Text style={s.heroTitulo}>uma <Text style={{ color: c.dourado }}>experiência.</Text></Text>
            <Text style={s.descricao}>Sabor, qualidade e um ambiente aconchegante para tornar seu momento ainda melhor.</Text>
            <Link href="/Cardapio" asChild>
              <TouchableOpacity style={s.botao}><Text style={s.botaoTexto}>Conheça nosso cardápio</Text></TouchableOpacity>
            </Link>
          </View>
        </View>

        <View style={s.diferenciais}>
          {DIFERENCIAIS.map((d, i) => (
            <View key={d.titulo} style={[s.info, i > 0 && s.separador]}>
              <Image source={d.svg} style={s.infoIcone} contentFit="contain" />
              <View style={{ flex: 1 }}>
                <Text style={s.infoTitulo}>{d.titulo}</Text>
                <Text style={s.infoTexto}>{d.texto}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={s.destaques}>
          <View style={s.tituloLinha}>
            <View style={s.linha} />
            <Text style={s.tituloSecao}>Produtos em <Text style={{ color: c.dourado }}>Destaque</Text></Text>
            <View style={s.linha} />
          </View>

          <View style={s.cards}>
            {destaques.map((p) => (
              <View key={p.id} style={s.card}>
                <Image source={p.img} style={s.cardImagem} contentFit="cover" />
                <View style={s.cardInfo}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.cardNome} numberOfLines={2}>{p.titulo}</Text>
                    <Text style={s.preco}>{preco(p.preco)}</Text>
                  </View>
                  <TouchableOpacity style={s.btnCarrinho} onPress={() => adicionar(p.id)}>
                    <Image source={icones.carrinho} style={{ width: 18, height: 18 }} contentFit="contain" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>
        <Footer />
      </ScrollView>

      <ToastCarrinho />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },
  hero: { justifyContent: 'flex-start', backgroundColor: c.fundo, overflow: 'hidden' },
  heroTexto: { padding: 24, paddingTop: 36 },
  boasVindas: { color: c.dourado, fontFamily: f.serif, fontSize: 17, marginBottom: 10 },
  heroTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 38, lineHeight: 44 },
  descricao: { color: c.creme, fontFamily: f.sans, fontSize: 16, lineHeight: 24, marginTop: 16, maxWidth: 320 },
  botao: { alignSelf: 'flex-start', marginTop: 24, paddingVertical: 14, paddingHorizontal: 28, borderRadius: 999, backgroundColor: c.douradoF },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 15 },
  diferenciais: { backgroundColor: c.escuro, paddingVertical: 16, paddingHorizontal: 20 },
  info: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14 },
  infoIcone: { width: 38, height: 38 },
  separador: { borderTopWidth: 1, borderTopColor: c.borda },
  infoTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 17 },
  infoTexto: { color: c.suave, fontFamily: f.sans, fontSize: 13, marginTop: 2 },
  destaques: { paddingHorizontal: 16, paddingTop: 30, paddingBottom: 40 },
  tituloLinha: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  linha: { flex: 1, height: 2, backgroundColor: c.dourado },
  tituloSecao: { color: c.creme, fontFamily: f.serif, fontSize: 22, textAlign: 'center' },
  vazio: { color: c.suave, fontFamily: f.sans, textAlign: 'center' },
  cards: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 16 },
  card: { width: '48%', overflow: 'hidden', backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 12 },
  cardImagem: { width: '100%', height: 110, backgroundColor: c.borda },
  cardInfo: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12 },
  cardNome: { color: c.creme, fontFamily: f.serif, fontSize: 15, lineHeight: 19, marginBottom: 6 },
  preco: { color: c.dourado, fontFamily: f.serifB, fontSize: 16 },
  btnCarrinho: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.douradoF, borderRadius: 17 },
  login: { paddingHorizontal: 24, paddingBottom: 40 },
  loginTexto: { color: c.suave, fontFamily: f.sans, fontSize: 15 },
});