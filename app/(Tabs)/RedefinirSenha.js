import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#BBA58C', borda: '#8A6040', erro: '#E5877A', ok: '#9CCB8A' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const Campo = ({ label, valor, onChange, placeholder, visivel, onToggle }) => (
  <View>
    <Text style={s.label}>{label}</Text>
    <View style={s.inputBox}>
      <TextInput
        style={s.input}
        placeholder={placeholder}
        placeholderTextColor={c.suave}
        value={valor}
        onChangeText={onChange}
        secureTextEntry={!visivel}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity onPress={onToggle} hitSlop={10}>
        <Text style={s.verSenha}>{visivel ? 'Ocultar' : 'Mostrar'}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const lerParametros = (url) => {
  const [base, hash] = url.split('#');
  const query = base.split('?')[1] ?? '';
  return new URLSearchParams(`${query}&${hash ?? ''}`);
};

export default function RedefinirSenha() {
  // useLinkingURL entrega o link mais recente, mesmo com o app já aberto
  const url = Linking.useLinkingURL();
  const [detalhe, setDetalhe] = useState('');
  const [estado, setEstado] = useState('validando');
  const [salvando, setSalvando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [verConfirma, setVerConfirma] = useState(false);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    if (!url) return;
    let ativo = true;
    (async () => {
      const p = lerParametros(url);
      const accessToken = p.get('access_token');
      const refreshToken = p.get('refresh_token');
      const code = p.get('code');
      let erro = null;

      if (p.get('error') || p.get('error_description')) {
        erro = { message: p.get('error_description') || p.get('error') };
      } else if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
        erro = error;
      } else if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        erro = error;
      } else {
        const { data } = await supabase.auth.getSession();
        erro = data.session ? null : { message: 'O link chegou sem os dados de acesso.' };
      }

      if (ativo) {
        setDetalhe(erro?.message ?? '');
        setEstado(erro ? 'invalido' : 'pronto');
      }
    })();
    return () => {
      ativo = false;
    };
  }, [url]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setEstado((atual) => (atual === 'validando' && !url ? 'invalido' : atual));
    }, 3000);
    return () => clearTimeout(timer);
  }, [url]);

  const salvar = async () => {
    if (salvando) return;
    if (!senha || !confirma) {
      setSucesso(false);
      setMensagem('Preencha os dois campos.');
      return;
    }
    if (senha.length < 8) {
      setSucesso(false);
      setMensagem('A senha precisa ter no mínimo 8 caracteres.');
      return;
    }
    if (senha !== confirma) {
      setSucesso(false);
      setMensagem('As senhas não coincidem.');
      return;
    }
    setSalvando(true);
    setMensagem('');
    const { error } = await supabase.auth.updateUser({ password: senha });
    if (error) {
      setSalvando(false);
      setSucesso(false);
      setMensagem(error.message?.toLowerCase().includes('different') ? 'A nova senha precisa ser diferente da atual.' : 'Não foi possível salvar a nova senha. Tente novamente.');
      console.log('Erro ao salvar senha:', error.message);
      return;
    }
    await supabase.auth.signOut();
    setSucesso(true);
    setMensagem('Senha alterada com sucesso! Redirecionando para o login...');
    setTimeout(() => router.replace('/Login'), 1500);
  };

  return (
    <View style={s.tela}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Header />

        <View style={s.corpo}>
          <Image
            source={require('../../assets/images/BackGroundCadastro.png')}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />

          <Image
            source={require('../../assets/images/cafe_central_logo_classic.png')}
            style={s.logo}
            contentFit="contain"
          />

          <Text style={s.titulo}>Quase lá,</Text>
          <Text style={s.destaque}>nova senha.</Text>
          <View style={s.divisor} />
          <Text style={s.intro}>Escolha uma senha nova com no mínimo 8 caracteres e volte a aproveitar seu café.</Text>

          <View style={s.card}>
            <Text style={s.h1}>NOVA SENHA</Text>
            <Text style={s.subtitulo}>Defina a nova senha da sua conta.</Text>

            {estado === 'validando' ? <Text style={s.estado}>Validando seu link...</Text> : null}

            {estado === 'invalido' ? (
              <View>
                <Text style={[s.estado, { color: c.erro }]}>Link inválido ou expirado. Peça um novo link para redefinir sua senha.</Text>
                {detalhe ? <Text style={s.estado}>Detalhe: {detalhe}</Text> : null}
                <Link href="/EsqueceuSenha" asChild>
                  <TouchableOpacity style={s.btn}>
                    <Text style={s.btnTexto}>Pedir novo link</Text>
                  </TouchableOpacity>
                </Link>
              </View>
            ) : null}

            {estado === 'pronto' ? (
              <View>
                <Campo label="Nova senha:" valor={senha} onChange={setSenha} placeholder="Mínimo 8 caracteres" visivel={verSenha} onToggle={() => setVerSenha((v) => !v)} />
                <Campo label="Confirmar nova senha:" valor={confirma} onChange={setConfirma} placeholder="Repita a nova senha" visivel={verConfirma} onToggle={() => setVerConfirma((v) => !v)} />

                {mensagem ? <Text style={[s.mensagem, { color: sucesso ? c.ok : c.erro }]}>{mensagem}</Text> : null}

                <TouchableOpacity style={[s.btn, salvando && { opacity: 0.6 }]} onPress={salvar} disabled={salvando}>
                  <Text style={s.btnTexto}>{salvando ? 'Salvando...' : 'Salvar nova senha'}</Text>
                </TouchableOpacity>
              </View>
            ) : null}

            <Link href="/Login" asChild>
              <TouchableOpacity style={s.voltar}>
                <Text style={s.voltarTexto}>
                  Quer voltar? <Text style={s.voltarDestaque}>Ir para o login</Text>
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        <Footer />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },
  corpo: { alignItems: 'center', overflow: 'hidden', backgroundColor: c.fundo, paddingTop: 32, paddingBottom: 48, paddingHorizontal: 20 },

  logo: { width: 110, height: 110, marginBottom: 16 },
  titulo: { color: c.creme, fontFamily: f.serif, fontSize: 38, lineHeight: 44, textAlign: 'center' },
  destaque: { color: c.douradoF, fontFamily: f.serif, fontStyle: 'italic', fontSize: 38, lineHeight: 44, textAlign: 'center' },
  divisor: { width: 80, height: 2, backgroundColor: c.douradoF, marginVertical: 16 },
  intro: { color: c.creme, fontFamily: f.sans, fontSize: 15, lineHeight: 22, textAlign: 'center', paddingHorizontal: 16 },

  card: { width: '100%', marginTop: 28, padding: 22, backgroundColor: 'rgba(42,25,10,0.72)', borderWidth: 1, borderColor: c.douradoF, borderRadius: 26 },
  h1: { color: c.creme, fontFamily: f.serifB, fontSize: 28, textAlign: 'center' },
  subtitulo: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', marginTop: 4, marginBottom: 8 },

  label: { color: c.creme, fontFamily: f.serifB, fontSize: 16, marginTop: 16, marginBottom: 8 },
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, backgroundColor: 'rgba(138,96,64,0.28)', borderWidth: 1, borderColor: c.borda, borderRadius: 20 },
  input: { flex: 1, height: 52, color: c.creme, fontFamily: f.sans, fontSize: 15 },
  verSenha: { color: c.dourado, fontFamily: f.sansB, fontSize: 13 },

  estado: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', marginTop: 16 },
  mensagem: { color: c.erro, fontFamily: f.sans, fontSize: 13, textAlign: 'center', marginTop: 14 },

  btn: { marginTop: 22, height: 54, backgroundColor: c.douradoF, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  btnTexto: { color: c.fundo, fontFamily: f.sansB, fontSize: 18 },

  voltar: { marginTop: 18, alignItems: 'center' },
  voltarTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14 },
  voltarDestaque: { color: c.douradoF, fontFamily: f.sans },
});