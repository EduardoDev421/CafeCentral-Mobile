import { Image } from 'expo-image';
import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import RotaProtegida from '../../components/RotaProtegida';
import ToastCarrinho from '../../components/ToastCarrinho';
import { adicionar } from '../../lib/carrinho';
import { PRODUTOS } from '../../constants/cardapio';
import { icones } from '../../constants/icones';

const c = { fundo: '#412D1C', escuro: '#2A190A', clara: '#5A3B23', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const ROTULOS = {
  cafe: 'Café', lanche: 'Lanche', sobremesa: 'Sobremesa',
  quente: 'Quente', doce: 'Doce', salgado: 'Salgado',
};

const preco = (v) => `R$ ${Number(v).toFixed(2).replace('.', ',')}`;

function DetalhesConteudo() {
  const { id } = useLocalSearchParams();
  const produto = PRODUTOS.find((p) => String(p.id) === String(id));

  return (
    <View style={{ flex: 1, backgroundColor: c.fundo }}>
      <ScrollView style={s.tela}>
        <Header ativo="cardapio" />

        <View style={s.conteudo}>
          {/* MIGALHAS */}
          <View style={s.migalhas}>
            <Link href="/"><Text style={s.migalhaLink}>Início</Text></Link>
            <Text style={s.migalhaSep}>/</Text>
            <Link href="/Cardapio"><Text style={s.migalhaLink}>Cardápio</Text></Link>
            <Text style={s.migalhaSep}>/</Text>
            <Text style={s.migalhaAtual} numberOfLines={1}>{produto ? produto.titulo : 'Detalhes do Produto'}</Text>
          </View>

          {!produto && (
            <View style={s.centro}>
              <Text style={s.mensagem}>Produto não encontrado.</Text>
              <Link href="/Cardapio" asChild>
                <TouchableOpacity style={s.botao}><Text style={s.botaoTexto}>Voltar ao cardápio</Text></TouchableOpacity>
              </Link>
            </View>
          )}

          {produto && (
            <View style={s.card}>
              <Image source={produto.img} style={s.imagem} contentFit="cover" />

              <View style={s.tags}>
                <Text style={s.tag}>{ROTULOS[produto.tipo]}</Text>
                <Text style={s.tag}>{ROTULOS[produto.categoria]}</Text>
              </View>

              <Text style={s.nome}>{produto.titulo}</Text>
              <View style={s.linha} />
              <Text style={s.preco}>{preco(produto.preco)}</Text>
              <Text style={s.descricao}>{produto.desc}</Text>

              <TouchableOpacity style={s.botao} activeOpacity={0.8} onPress={() => adicionar(produto.id)}>
                <Image source={icones.carrinho} style={{ width: 20, height: 20 }} contentFit="contain" />
                <Text style={s.botaoTexto}>Adicionar ao carrinho</Text>
              </TouchableOpacity>

              <Link href="/Cardapio" asChild>
                <TouchableOpacity style={s.botaoVoltar} activeOpacity={0.8}>
                  <Text style={s.botaoVoltarTexto}>← Voltar ao cardápio</Text>
                </TouchableOpacity>
              </Link>
            </View>
          )}
        </View>

        <Footer />
      </ScrollView>

      {/* Aviso "adicionado ao carrinho" (fica fora do ScrollView) */}
      <ToastCarrinho />
    </View>
  );
}

export default function Detalhes() {
  return (
    <RotaProtegida>
      <DetalhesConteudo />
    </RotaProtegida>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },
  conteudo: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 },

  migalhas: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 20 },
  migalhaLink: { color: c.dourado, fontFamily: f.sans, fontSize: 13 },
  migalhaSep: { color: c.suave, fontFamily: f.sans, fontSize: 13 },
  migalhaAtual: { flexShrink: 1, color: c.creme, fontFamily: f.sansB, fontSize: 13 },

  centro: { alignItems: 'center', paddingVertical: 40, gap: 14 },
  mensagem: { color: c.suave, fontFamily: f.sans, fontSize: 15, textAlign: 'center' },

  card: { padding: 16, backgroundColor: c.clara, borderWidth: 2, borderColor: c.borda, borderRadius: 20 },
  imagem: { width: '100%', height: 260, borderRadius: 14, backgroundColor: c.borda },
  tags: { flexDirection: 'row', gap: 8, marginTop: 16 },
  tag: { overflow: 'hidden', paddingVertical: 4, paddingHorizontal: 12, color: c.escuro, fontFamily: f.sansB, fontSize: 12, backgroundColor: c.dourado, borderRadius: 999 },
  nome: { color: c.creme, fontFamily: f.serif, fontSize: 26, lineHeight: 32, marginTop: 12 },
  linha: { width: 80, height: 2, marginTop: 10, backgroundColor: c.douradoF },
  preco: { color: c.dourado, fontFamily: f.serifB, fontSize: 24, marginTop: 14 },
  descricao: { color: c.creme, fontFamily: f.sans, fontSize: 15, lineHeight: 23, marginTop: 14 },

  botao: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 24, paddingVertical: 14, paddingHorizontal: 28, backgroundColor: c.douradoF, borderRadius: 999 },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 15 },
  botaoVoltar: { alignItems: 'center', marginTop: 12, paddingVertical: 12, borderWidth: 1, borderColor: c.douradoF, borderRadius: 999 },
  botaoVoltarTexto: { color: c.douradoF, fontFamily: f.sansB, fontSize: 14 },
});