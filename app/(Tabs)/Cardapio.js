import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import RotaProtegida from '../../components/RotaProtegida';
import ToastCarrinho from '../../components/ToastCarrinho';
import { PRODUTOS } from '../../constants/cardapio';
import { adicionar } from '../../lib/carrinho';

const c = { fundo: '#412D1C', escuro: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const TIPOS = [
  { valor: '', texto: 'Todos' },
  { valor: 'cafe', texto: 'Cafés' },
  { valor: 'lanche', texto: 'Lanches' },
  { valor: 'sobremesa', texto: 'Sobremesas' },
];
const CATEGORIAS = [
  { valor: '', texto: 'Todas' },
  { valor: 'quente', texto: 'Quentes' },
  { valor: 'doce', texto: 'Doces' },
  { valor: 'salgado', texto: 'Salgados' },
];
const ORDENACOES = [
  { valor: '', texto: 'Padrão' },
  { valor: 'menor-preco', texto: 'Menor preço' },
  { valor: 'maior-preco', texto: 'Maior preço' },
  { valor: 'az', texto: 'A-Z' },
  { valor: 'za', texto: 'Z-A' },
];

const preco = (v) => `R$ ${Number(v).toFixed(2).replace('.', ',')}`;
const normalizar = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const Chips = ({ titulo, opcoes, valor, onChange }) => (
  <View style={{ marginTop: 12 }}>
    <Text style={s.filtroTitulo}>{titulo}</Text>
    <View style={s.chips}>
      {opcoes.map((o) => {
        const ativo = valor === o.valor;
        return (
          <TouchableOpacity
            key={o.valor || 'todos'}
            style={StyleSheet.flatten([s.chip, ativo && s.chipAtivo])}
            onPress={() => onChange(o.valor)}
          >
            <Text style={StyleSheet.flatten([s.chipTexto, ativo && s.chipTextoAtivo])}>{o.texto}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  </View>
);

function CardapioConteudo() {
  const [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [ordenacao, setOrdenacao] = useState('');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  const lista = useMemo(() => {
    let r = PRODUTOS.filter((p) => {
      if (busca && !normalizar(p.titulo).includes(normalizar(busca))) return false;
      if (tipo && p.tipo !== tipo) return false;
      if (categoria && p.categoria !== categoria) return false;
      return true;
    });
    if (ordenacao === 'menor-preco') r = [...r].sort((a, b) => a.preco - b.preco);
    if (ordenacao === 'maior-preco') r = [...r].sort((a, b) => b.preco - a.preco);
    if (ordenacao === 'az') r = [...r].sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
    if (ordenacao === 'za') r = [...r].sort((a, b) => b.titulo.localeCompare(a.titulo, 'pt-BR'));
    return r;
  }, [busca, tipo, categoria, ordenacao]);

  const nFiltros = [tipo, categoria, ordenacao].filter(Boolean).length;

  const limpar = () => {
    setBusca('');
    setTipo('');
    setCategoria('');
    setOrdenacao('');
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.fundo }}>
      <ScrollView style={s.tela} keyboardShouldPersistTaps="handled">
        <Header ativo="cardapio" />

        {/* FUNDO ÚNICO: cobre o título e a barra de busca */}
        <View style={s.topo}>
          <Image
            source={require('../../assets/images/MiniBackgroundCardapio.png')}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="top"
          />
          <LinearGradient
            colors={['rgba(65,45,28,0.1)', 'rgba(65,45,28,0.2)', 'rgba(65,45,28,0.7)', c.fundo]}
            locations={[0, 0.4, 0.8, 1]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />

          {/* TÍTULO */}
          <View style={s.banner}>
            <View style={s.inicio}>
              <Text style={s.h1}>Nosso Cardápio</Text>
              <View style={s.divisor}>
                <View style={s.divisorLinha} />
                <View style={s.divisorBolinha} />
                <View style={s.divisorLinha} />
              </View>
              <Text style={s.descricao}>Cafés especiais, bebidas artesanais e lanches feitos com ingredientes selecionados.</Text>
            </View>
          </View>

          {/* BUSCA + FILTROS */}
          <View style={s.barra}>
            <View style={s.barraLinha}>
              <TextInput
                style={s.busca}
                placeholder="Buscar no cardápio..."
                placeholderTextColor={c.suave}
                value={busca}
                onChangeText={setBusca}
                returnKeyType="search"
              />
              <TouchableOpacity
                style={StyleSheet.flatten([s.btnFiltro, (mostrarFiltros || nFiltros > 0) && s.btnFiltroAtivo])}
                onPress={() => setMostrarFiltros((v) => !v)}
              >
                <Text style={StyleSheet.flatten([s.btnFiltroTexto, (mostrarFiltros || nFiltros > 0) && { color: c.escuro }])}>
                  Filtros{nFiltros > 0 ? ` (${nFiltros})` : ''}
                </Text>
              </TouchableOpacity>
            </View>

            {mostrarFiltros && (
              <View>
                <Chips titulo="Tipo" opcoes={TIPOS} valor={tipo} onChange={setTipo} />
                <Chips titulo="Categoria" opcoes={CATEGORIAS} valor={categoria} onChange={setCategoria} />
                <Chips titulo="Ordenar por" opcoes={ORDENACOES} valor={ordenacao} onChange={setOrdenacao} />
              </View>
            )}
          </View>
        </View>

        {/* LISTA */}
        <View style={s.lista}>
          <View style={s.resultadoLinha}>
            <Text style={s.resultado}>{lista.length} {lista.length === 1 ? 'produto' : 'produtos'}</Text>
            {(busca || nFiltros > 0) && (
              <TouchableOpacity onPress={limpar}><Text style={s.limpar}>Limpar</Text></TouchableOpacity>
            )}
          </View>

          {lista.length === 0 && <Text style={s.vazio}>Nenhum produto encontrado.</Text>}

          <View style={{ gap: 12 }}>
            {lista.map((p) => (
              <View key={p.id} style={s.card}>
                <Image source={p.img} style={s.cardImagem} contentFit="cover" />
                <View style={s.cardCorpo}>
                  <Text style={s.cardNome} numberOfLines={2}>{p.titulo}</Text>
                  <Text style={s.cardDescricao} numberOfLines={2}>{p.desc}</Text>
                  <Text style={s.preco}>{preco(p.preco)}</Text>
                  <View style={s.cardBotoes}>
                    <Link href={{ pathname: '/Detalhes', params: { id: String(p.id) } }} asChild>
                      <TouchableOpacity style={s.btnDetalhes}>
                        <Text style={s.btnDetalhesTexto}>Ver detalhes</Text>
                      </TouchableOpacity>
                    </Link>
                    <TouchableOpacity style={s.btnAdicionar} onPress={() => adicionar(p.id)}>
                      <Text style={s.btnAdicionarTexto}>Adicionar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <Footer />
      </ScrollView>

      {/* Aviso "adicionado ao carrinho" (fica fora do ScrollView) */}
      <ToastCarrinho />
    </View>
  );
}

export default function Cardapio() {
  return (
    <RotaProtegida>
      <CardapioConteudo />
    </RotaProtegida>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },

  topo: { overflow: 'hidden', backgroundColor: c.fundo, paddingBottom: 24 },
  banner: { height: 200, justifyContent: 'center' },
  inicio: { alignItems: 'center', paddingHorizontal: 24 },
  h1: { color: c.creme, fontFamily: f.serif, fontSize: 30, textAlign: 'center' },
  divisor: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  divisorLinha: { width: 60, height: 1, backgroundColor: c.douradoF },
  divisorBolinha: { width: 7, height: 7, marginHorizontal: 10, borderRadius: 4, backgroundColor: c.douradoF },
  descricao: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 21, textAlign: 'center' },

  barra: { marginHorizontal: 12, padding: 12, backgroundColor: 'rgba(42,25,10,0.85)', borderWidth: 1, borderColor: c.borda, borderRadius: 16 },
  barraLinha: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  busca: { flex: 1, paddingVertical: 10, paddingHorizontal: 14, color: c.creme, fontFamily: f.sans, fontSize: 14, backgroundColor: c.fundo, borderWidth: 1, borderColor: c.douradoF, borderRadius: 999 },
  btnFiltro: { paddingVertical: 10, paddingHorizontal: 14, borderWidth: 1, borderColor: c.douradoF, borderRadius: 999 },
  btnFiltroAtivo: { backgroundColor: c.douradoF },
  btnFiltroTexto: { color: c.douradoF, fontFamily: f.sansB, fontSize: 13 },
  filtroTitulo: { color: c.dourado, fontFamily: f.sansB, fontSize: 12, marginBottom: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 7, paddingHorizontal: 14, backgroundColor: c.fundo, borderWidth: 1, borderColor: c.borda, borderRadius: 999 },
  chipAtivo: { backgroundColor: c.douradoF, borderColor: c.douradoF },
  chipTexto: { color: c.creme, fontFamily: f.sans, fontSize: 13 },
  chipTextoAtivo: { color: c.escuro, fontFamily: f.sansB },

  lista: { paddingHorizontal: 12, paddingTop: 8, paddingBottom: 40 },
  resultadoLinha: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, paddingHorizontal: 4 },
  resultado: { color: c.suave, fontFamily: f.sans, fontSize: 13 },
  limpar: { color: c.dourado, fontFamily: f.sansB, fontSize: 13, textDecorationLine: 'underline' },
  vazio: { color: c.suave, fontFamily: f.sans, textAlign: 'center', marginVertical: 20 },

  card: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 14 },
  cardImagem: { width: 100, height: 100, borderRadius: 10, backgroundColor: c.borda },
  cardCorpo: { flex: 1 },
  cardNome: { color: c.creme, fontFamily: f.serifB, fontSize: 16, lineHeight: 20 },
  cardDescricao: { color: c.suave, fontFamily: f.sans, fontSize: 12, lineHeight: 17, marginTop: 3 },
  preco: { color: c.dourado, fontFamily: f.serifB, fontSize: 16, marginTop: 5 },
  cardBotoes: { flexDirection: 'row', gap: 8, marginTop: 8 },
  btnDetalhes: { paddingVertical: 7, paddingHorizontal: 12, borderWidth: 1, borderColor: c.douradoF, borderRadius: 999 },
  btnDetalhesTexto: { color: c.douradoF, fontFamily: f.sansB, fontSize: 12 },
  btnAdicionar: { paddingVertical: 7, paddingHorizontal: 14, backgroundColor: c.douradoF, borderRadius: 999 },
  btnAdicionarTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 12 },
});