import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import RotaProtegida from '../../components/RotaProtegida';
import { alterarQtd, limpar, remover, useCarrinho } from '../../lib/carrinho';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#412D1C', escuro: '#2A190A', clara: '#5A3B23', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040', perigo: '#E0524B' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const preco = (v) => `R$ ${Number(v).toFixed(2).replace('.', ',')}`;

function CarrinhoConteudo() {
  const { linhas, total, quantidade } = useCarrinho();
  const [mensagem, setMensagem] = useState(null);
  const [erro, setErro] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const vazio = linhas.length === 0;

  const finalizar = async () => {
    if (vazio || enviando) return;
    setEnviando(true);
    setErro(null);
    const itens = linhas.map((l) => ({ produto_id: String(l.id), quantidade: l.qtd }));
    const { error } = await supabase.from('itens_pedido').insert(itens);
    setEnviando(false);
    if (error) {
      setErro('Não foi possível finalizar o pedido. Tente novamente.');
      return;
    }
    limpar();
    setMensagem('Pedido finalizado! Obrigado pela preferência.');
  };

  const limparTudo = () => {
    if (vazio) return;
    limpar();
    setMensagem(null);
    setErro(null);
  };

  return (
    <ScrollView style={s.tela} contentContainerStyle={{ flexGrow: 1 }}>
      <Header ativo="carrinho" />

      <View style={s.conteudo}>
        <Text style={s.h1}>Seu Carrinho</Text>
        <View style={s.divisor}>
          <View style={s.divisorLinha} />
          <View style={s.divisorBolinha} />
          <View style={s.divisorLinha} />
        </View>

        {vazio ? (
          <View style={s.vazio}>
            <Text style={s.vazioTitulo}>{mensagem ?? 'Seu carrinho está vazio'}</Text>
            {!mensagem && <Text style={s.vazioTexto}>Que tal conhecer o nosso cardápio?</Text>}
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {linhas.map((l) => (
              <View key={l.id} style={s.item}>
                <Image source={l.produto.img} style={s.itemImagem} contentFit="cover" />
                <View style={s.itemCorpo}>
                  <Text style={s.itemNome} numberOfLines={2}>{l.produto.titulo}</Text>
                  <Text style={s.itemPreco}>{preco(l.produto.preco)}</Text>

                  <View style={s.itemLinha}>
                    <View style={s.qtd}>
                      <TouchableOpacity style={s.qtdBtn} onPress={() => alterarQtd(l.id, -1)}>
                        <Text style={s.qtdBtnTexto}>−</Text>
                      </TouchableOpacity>
                      <Text style={s.qtdNumero}>{l.qtd}</Text>
                      <TouchableOpacity style={s.qtdBtn} onPress={() => alterarQtd(l.id, 1)}>
                        <Text style={s.qtdBtnTexto}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={s.itemSubtotal}>{preco(l.produto.preco * l.qtd)}</Text>
                  </View>

                  <TouchableOpacity onPress={() => remover(l.id)} style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                    <Text style={s.remover}>Remover</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={s.resumo}>
          <Text style={s.resumoTitulo}>Resumo do Pedido</Text>
          <View style={s.resumoLinhaDivisor} />

          <View style={s.resumoLinha}>
            <Text style={s.resumoTexto}>Subtotal{quantidade > 0 ? ` (${quantidade} ${quantidade === 1 ? 'item' : 'itens'})` : ''}:</Text>
            <Text style={s.resumoTexto}>{preco(total)}</Text>
          </View>
          <View style={s.resumoLinha}>
            <Text style={s.resumoTexto}>Entrega:</Text>
            <Text style={s.resumoTexto}>Grátis</Text>
          </View>

          <View style={s.resumoLinhaDivisor} />
          <View style={s.resumoTotal}>
            <Text style={s.totalTexto}>Total:</Text>
            <Text style={s.totalValor}>{preco(total)}</Text>
          </View>

          {erro ? <Text style={s.erro}>{erro}</Text> : null}

          <TouchableOpacity
            style={StyleSheet.flatten([s.botao, (vazio || enviando) && s.desativado])}
            activeOpacity={0.8}
            onPress={finalizar}
            disabled={vazio || enviando}
          >
            <Text style={s.botaoTexto}>{enviando ? 'Enviando...' : 'Finalizar Pedido'}</Text>
          </TouchableOpacity>

          <Link href="/Cardapio" asChild>
            <TouchableOpacity style={s.botaoContorno} activeOpacity={0.8}>
              <Text style={s.botaoContornoTexto}>Continuar Comprando</Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity
            style={StyleSheet.flatten([s.botaoPerigo, vazio && s.desativado])}
            activeOpacity={0.8}
            onPress={limparTudo}
            disabled={vazio}
          >
            <Text style={s.botaoPerigoTexto}>Limpar Carrinho</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Footer />
    </ScrollView>
  );
}

export default function Carrinho() {
  return (
    <RotaProtegida>
      <CarrinhoConteudo />
    </RotaProtegida>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },
  conteudo: { flex: 1, paddingHorizontal: 12, paddingTop: 28, paddingBottom: 40 },

  h1: { color: c.creme, fontFamily: f.serif, fontSize: 30, textAlign: 'center' },
  divisor: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12, marginBottom: 22 },
  divisorLinha: { width: 60, height: 1, backgroundColor: c.douradoF },
  divisorBolinha: { width: 7, height: 7, marginHorizontal: 10, borderRadius: 4, backgroundColor: c.douradoF },

  vazio: { alignItems: 'center', gap: 6, paddingVertical: 28, paddingHorizontal: 16, backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 14 },
  vazioTitulo: { color: c.dourado, fontFamily: f.serif, fontSize: 18, textAlign: 'center' },
  vazioTexto: { color: c.creme, fontFamily: f.sans, fontSize: 13, textAlign: 'center' },

  item: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 14 },
  itemImagem: { width: 90, height: 90, borderRadius: 10, backgroundColor: c.borda },
  itemCorpo: { flex: 1 },
  itemNome: { color: c.creme, fontFamily: f.serifB, fontSize: 16, lineHeight: 20 },
  itemPreco: { color: c.suave, fontFamily: f.sans, fontSize: 13, marginTop: 2 },
  itemLinha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  itemSubtotal: { color: c.dourado, fontFamily: f.serifB, fontSize: 16 },
  remover: { color: c.dourado, fontFamily: f.sansB, fontSize: 13, textDecorationLine: 'underline' },

  qtd: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtdBtn: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.douradoF, borderRadius: 15 },
  qtdBtnTexto: { color: c.douradoF, fontFamily: f.sansB, fontSize: 18, lineHeight: 20 },
  qtdNumero: { minWidth: 18, color: c.creme, fontFamily: f.sansB, fontSize: 15, textAlign: 'center' },

  resumo: { marginTop: 20, padding: 18, backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 14 },
  resumoTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 20 },
  resumoLinhaDivisor: { height: 1, marginVertical: 12, backgroundColor: c.borda },
  resumoLinha: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  resumoTexto: { color: c.creme, fontFamily: f.sans, fontSize: 13 },
  resumoTotal: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  totalTexto: { color: c.dourado, fontFamily: f.serifB, fontSize: 18 },
  totalValor: { color: c.dourado, fontFamily: f.serifB, fontSize: 20 },
  erro: { color: c.perigo, fontFamily: f.sans, fontSize: 13, textAlign: 'center', marginBottom: 12 },

  botao: { alignItems: 'center', paddingVertical: 13, backgroundColor: c.douradoF, borderRadius: 999 },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 14 },
  botaoContorno: { alignItems: 'center', marginTop: 10, paddingVertical: 12, borderWidth: 1, borderColor: c.douradoF, borderRadius: 999 },
  botaoContornoTexto: { color: c.douradoF, fontFamily: f.sansB, fontSize: 14 },
  botaoPerigo: { alignItems: 'center', marginTop: 10, paddingVertical: 12, borderWidth: 1, borderColor: c.perigo, borderRadius: 999 },
  botaoPerigoTexto: { color: c.perigo, fontFamily: f.sansB, fontSize: 14 },
  desativado: { opacity: 0.5 },
});