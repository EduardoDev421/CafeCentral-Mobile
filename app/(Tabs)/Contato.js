import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Linking, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { icones } from '../../constants/icones';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#412D1C', escuro: '#2A190A', clara: '#5A3B23', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

// AJUSTE aos nomes reais da sua tabela no Supabase
const TABELA = 'tb_contato';
const COL = { nome: 'nome_contato', email: 'email_contato', assunto: 'assunto_contato', mensagem: 'mensagem_contato' };

const CANAIS = [
  { svg: icones.telefone, titulo: 'Telefone', texto: '(61) 1234-5678', url: 'tel:+556112345678' },
  { svg: icones.email, titulo: 'E-mail', texto: 'contato@cafe-central.com.br', url: 'mailto:contato@cafe-central.com.br' },
  { svg: icones.local, titulo: 'Endereço', texto: 'Rua Central, 123 - Brasília/DF' },
  { svg: icones.hora, titulo: 'Horário de Funcionamento', texto: 'Segunda a Sábado: 8h às 22h' },
];

const REDES = [
  { id: 'instagram', svg: icones.instagram },
  { id: 'facebook', svg: icones.facebook },
  { id: 'whatsapp', svg: icones.whatsapp },
];

const ASSUNTOS = [
  { valor: 'duvida', texto: 'Dúvida' },
  { valor: 'sugestao', texto: 'Sugestão' },
  { valor: 'pedido', texto: 'Pedido' },
  { valor: 'parceria', texto: 'Parceria' },
  { valor: 'reclamacao', texto: 'Reclamação' },
  { valor: 'outro', texto: 'Outro' },
];

const MAPA_URL = 'https://www.google.com/maps/search/?api=1&query=Rua+Central+123+Bras%C3%ADlia+DF';

const TituloCartao = ({ svg, titulo, subtitulo }) => (
  <View style={s.cartaoTitulo}>
    <Image source={svg} style={s.cartaoTituloIcone} contentFit="contain" />
    <View style={{ flex: 1 }}>
      <Text style={s.cartaoH2}>{titulo}</Text>
      <Text style={s.cartaoSub}>{subtitulo}</Text>
    </View>
  </View>
);

export default function Contato() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, texto: string }

  // Se a pessoa estiver logada, preenche nome e e-mail (sem apagar o que ela digitou)
  const preencherDadosUsuario = async (usuario) => {
    if (!usuario) return;
    setEmail((atual) => atual || usuario.email || '');

    let nomeUsuario = usuario.user_metadata?.nome;

    // Se o nome não estiver na sessão, busca na tabela tb_usuario
    if (!nomeUsuario) {
      const { data: perfil } = await supabase
        .from('tb_usuario')
        .select('nome_usuario')
        .eq('auth_id', usuario.id)
        .maybeSingle();
      nomeUsuario = perfil?.nome_usuario;
    }

    setNome((atual) => atual || nomeUsuario || '');
  };

  useEffect(() => {
    // Roda ao abrir a tela e sempre que a pessoa entra ou sai da conta
    const { data } = supabase.auth.onAuthStateChange((evento, sessao) => {
      if (evento === 'SIGNED_OUT') {
        setNome('');
        setEmail('');
        return;
      }
      // setTimeout: evita travar ao consultar o Supabase dentro deste aviso
      setTimeout(() => preencherDadosUsuario(sessao?.user), 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const abrir = (url) => Linking.openURL(url).catch(() => {});

  const enviar = async () => {
    if (!nome.trim() || !email.trim() || !assunto || !mensagem.trim()) {
      setStatus({ ok: false, texto: 'Preencha todos os campos.' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ ok: false, texto: 'Digite um e-mail válido.' });
      return;
    }

    setEnviando(true);
    setStatus(null);
    const { error } = await supabase.from(TABELA).insert({
      [COL.nome]: nome.trim(),
      [COL.email]: email.trim(),
      [COL.assunto]: assunto,
      [COL.mensagem]: mensagem.trim(),
    });
    setEnviando(false);

    if (error) {
      console.log('Erro ao enviar contato:', error.message);
      setStatus({ ok: false, texto: 'Não foi possível enviar. Tente novamente.' });
      return;
    }
    setStatus({ ok: true, texto: 'Mensagem enviada! Retornaremos em breve.' });
    setNome('');
    setEmail('');
    setAssunto('');
    setMensagem('');

    // os campos foram limpos, então preenche de novo
    const { data } = await supabase.auth.getSession();
    preencherDadosUsuario(data.session?.user);
  };

  return (
    <ScrollView style={s.tela} keyboardShouldPersistTaps="handled">
      <Header ativo="contato" />

      {/* INÍCIO */}
      <View style={s.inicio}>
        <Image
          source={require('../../assets/images/BackGroundContato.png')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="bottom"
        />
        <LinearGradient
          colors={[c.fundo, 'rgba(65,45,28,0.85)', 'rgba(65,45,28,0)', 'rgba(65,45,28,0)', c.fundo]}
          locations={[0, 0.35, 0.65, 0.85, 1]}
          style={StyleSheet.absoluteFill}
        />

        <Text style={s.rotulo}>FALE CONOSCO</Text>
        <Text style={s.h1}>Estamos aqui</Text>
        <Text style={s.h1}>para te <Text style={{ color: c.dourado }}>atender!</Text></Text>
        <Text style={s.descricao}>
          Tem alguma dúvida, sugestão ou quer fazer um pedido? Entre em contato com a nossa equipe.
        </Text>
      </View>

      {/* NOSSOS CONTATOS */}
      <View style={s.cartao}>
        <TituloCartao svg={icones.xicara} titulo="Nossos Contatos" subtitulo="Fale conosco através de nossos canais:" />

        <View style={{ gap: 14, marginTop: 20 }}>
          {CANAIS.map((canal) => (
            <View key={canal.titulo} style={s.canal}>
              <View style={s.canalIcone}>
                <Image source={canal.svg} style={{ width: 24, height: 24 }} contentFit="contain" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.canalTitulo}>{canal.titulo}</Text>
                {canal.url ? (
                  <TouchableOpacity onPress={() => abrir(canal.url)}>
                    <Text style={s.canalLink}>{canal.texto}</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={s.canalTexto}>{canal.texto}</Text>
                )}
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.mapa} activeOpacity={0.85} onPress={() => abrir(MAPA_URL)}>
          <Image source={icones.mapa} style={StyleSheet.absoluteFill} contentFit="cover" />
          <Text style={s.mapaRotulo}>Café Central</Text>
          <View style={s.mapaBotao}>
            <Text style={s.mapaBotaoTexto}>Ver no Google Maps</Text>
          </View>
        </TouchableOpacity>

        <View style={s.redes}>
          <Text style={s.redesTexto}>Siga-nos nas redes sociais:</Text>
          <View style={s.redesIcones}>
            {REDES.map((r) => (
              <TouchableOpacity key={r.id} style={s.redeBotao}>
                <Image source={r.svg} style={{ width: 22, height: 22 }} contentFit="contain" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* ENVIE UMA MENSAGEM */}
      <View style={s.cartao}>
        <TituloCartao
          svg={icones.enviar}
          titulo="Envie uma Mensagem"
          subtitulo="Preencha o formulário abaixo e retornaremos o mais breve possível."
        />

        <View style={{ gap: 12, marginTop: 20 }}>
          <TextInput
            style={s.input}
            placeholder="Nome"
            placeholderTextColor={c.suave}
            value={nome}
            onChangeText={setNome}
            autoComplete="name"
          />
          <TextInput
            style={s.input}
            placeholder="E-mail"
            placeholderTextColor={c.suave}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Text style={s.label}>Assunto</Text>
          <View style={s.chips}>
            {ASSUNTOS.map((a) => (
              <TouchableOpacity
                key={a.valor}
                style={StyleSheet.flatten([s.chip, assunto === a.valor && s.chipAtivo])}
                onPress={() => setAssunto(a.valor)}
              >
                <Text style={StyleSheet.flatten([s.chipTexto, assunto === a.valor && s.chipTextoAtivo])}>{a.texto}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={StyleSheet.flatten([s.input, s.textarea])}
            placeholder="Mensagem..."
            placeholderTextColor={c.suave}
            value={mensagem}
            onChangeText={setMensagem}
            multiline
            maxLength={500}
            textAlignVertical="top"
          />
          <Text style={s.contador}>{mensagem.length}/500</Text>

          {status && (
            <Text style={StyleSheet.flatten([s.status, { color: status.ok ? '#8FD19E' : '#F2A6A0' }])}>{status.texto}</Text>
          )}

          <TouchableOpacity
            style={StyleSheet.flatten([s.botao, enviando && { opacity: 0.6 }])}
            activeOpacity={0.8}
            onPress={enviar}
            disabled={enviando}
          >
            <Text style={s.botaoTexto}>{enviando ? 'Enviando...' : 'Enviar Mensagem'}</Text>
          </TouchableOpacity>
        </View>

        <View style={s.seguranca}>
          <Image source={icones.seguranca} style={{ width: 18, height: 18 }} contentFit="contain" />
          <Text style={s.segurancaTexto}>Seus dados estão seguros. Não compartilhamos suas informações.</Text>
        </View>
      </View>

      <View style={{ height: 40 }} />
      <Footer />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },

  // início
  inicio: { minHeight: 540, paddingHorizontal: 24, paddingTop: 36, paddingBottom: 24 },
  rotulo: { color: c.dourado, fontFamily: f.sansB, fontSize: 13, letterSpacing: 2, marginBottom: 10 },
  h1: { color: c.creme, fontFamily: f.serif, fontSize: 34, lineHeight: 40 },
  descricao: { color: c.creme, fontFamily: f.sans, fontSize: 15, lineHeight: 23, marginTop: 14 },

  // cartões
  cartao: { marginHorizontal: 15, marginBottom: 24, padding: 18, backgroundColor: c.clara, borderWidth: 2, borderColor: c.borda, borderRadius: 20 },
  cartaoTitulo: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cartaoTituloIcone: { width: 44, height: 44 },
  cartaoH2: { color: c.creme, fontFamily: f.serif, fontSize: 20 },
  cartaoSub: { color: c.suave, fontFamily: f.sans, fontSize: 13, lineHeight: 18, marginTop: 2 },

  // canais
  canal: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  canalIcone: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: c.escuro, borderWidth: 1, borderColor: c.douradoF, borderRadius: 23 },
  canalTitulo: { color: c.dourado, fontFamily: f.serif, fontSize: 16 },
  canalTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14, marginTop: 2 },
  canalLink: { color: c.creme, fontFamily: f.sans, fontSize: 14, marginTop: 2, textDecorationLine: 'underline' },

  // mapa
  mapa: { height: 150, marginTop: 22, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 14 },
  mapaRotulo: { color: c.creme, fontFamily: f.serif, fontSize: 16, marginBottom: 10 },
  mapaBotao: { paddingVertical: 8, paddingHorizontal: 18, backgroundColor: c.douradoF, borderRadius: 999 },
  mapaBotaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 13 },

  // redes
  redes: { marginTop: 22, alignItems: 'center' },
  redesTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14, marginBottom: 12 },
  redesIcones: { flexDirection: 'row', gap: 14 },
  redeBotao: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: c.escuro, borderWidth: 1, borderColor: c.douradoF, borderRadius: 22 },

  // formulário
  label: { color: c.creme, fontFamily: f.sansB, fontSize: 14, marginTop: 4 },
  input: { paddingVertical: 12, paddingHorizontal: 14, color: c.creme, fontFamily: f.sans, fontSize: 15, backgroundColor: c.escuro, borderWidth: 1, borderColor: c.borda, borderRadius: 10 },
  textarea: { minHeight: 120 },
  contador: { color: c.suave, fontFamily: f.sans, fontSize: 12, textAlign: 'right', marginTop: -6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderWidth: 1, borderColor: c.borda, borderRadius: 999, backgroundColor: c.escuro },
  chipAtivo: { backgroundColor: c.douradoF, borderColor: c.douradoF },
  chipTexto: { color: c.creme, fontFamily: f.sans, fontSize: 13 },
  chipTextoAtivo: { color: c.escuro, fontFamily: f.sansB },
  status: { fontFamily: f.sansB, fontSize: 14, textAlign: 'center' },
  botao: { alignItems: 'center', paddingVertical: 14, backgroundColor: c.douradoF, borderRadius: 999 },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 15 },
  seguranca: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 18 },
  segurancaTexto: { flex: 1, color: c.suave, fontFamily: f.sans, fontSize: 12, lineHeight: 17 },
});