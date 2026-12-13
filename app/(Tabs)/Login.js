import { Image } from 'expo-image';
import { Link, Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#BBA58C', borda: '#8A6040', erro: '#E5877A' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { session, loading } = useAuth();
  const { redirect } = useLocalSearchParams();

  // só aceita caminhos internos (começam com "/" e não com "//")
  const alvo = typeof redirect === 'string' ? redirect : '/';
  const destino = alvo.startsWith('/') && !alvo.startsWith('//') ? alvo : '/';

  const entrar = async () => {
    if (!email.trim() || !senha) {
      setMensagem('Preencha e-mail e senha.');
      return;
    }
    setMensagem('');
    setEnviando(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });
      if (error) setMensagem('E-mail ou senha incorretos.');
      // sucesso: o <Redirect> abaixo leva para a tela que a pessoa queria
    } catch {
      setMensagem('Não foi possível conectar. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  // já está logado (ou acabou de logar): volta para a tela que a pessoa queria
  if (!loading && session) return <Redirect href={destino} />;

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

          <Text style={s.titulo}>Que bom te ver</Text>
          <Text style={s.destaque}>novamente!</Text>
          <View style={s.divisor} />
          <Text style={s.intro}>Acesse sua conta e continue vivendo a melhor experiência em cada xícara.</Text>

          <View style={s.card}>
            <Text style={s.h1}>LOGIN</Text>
            <Text style={s.subtitulo}>Entre na sua conta para continuar acessando nossos serviços.</Text>

            <Text style={s.label}>E-mail:</Text>
            <View style={s.inputBox}>
              <TextInput
                style={s.input}
                placeholder="Digite seu e-mail"
                placeholderTextColor={c.suave}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={s.label}>Senha:</Text>
            <View style={s.inputBox}>
              <TextInput
                style={s.input}
                placeholder="Digite sua senha"
                placeholderTextColor={c.suave}
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!verSenha}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity onPress={() => setVerSenha((v) => !v)} hitSlop={10}>
                <Text style={s.verSenha}>{verSenha ? 'Ocultar' : 'Mostrar'}</Text>
              </TouchableOpacity>
            </View>

            <Link href="/EsqueceuSenha" asChild>
              <TouchableOpacity style={s.esqueci}>
                <Text style={s.esqueciTexto}>Esqueceu a senha?</Text>
              </TouchableOpacity>
            </Link>

            {mensagem ? <Text style={s.mensagem}>{mensagem}</Text> : null}

            <TouchableOpacity style={s.btnEntrar} onPress={entrar} disabled={enviando}>
              <Text style={s.btnEntrarTexto}>{enviando ? 'Entrando...' : 'Entrar'}</Text>
            </TouchableOpacity>

            <Link href="/Cadastro" asChild>
              <TouchableOpacity style={s.cadastro}>
                <Text style={s.cadastroTexto}>
                  Não tem uma conta? <Text style={s.cadastroDestaque}>Faça seu cadastro</Text>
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
  h1: { color: c.creme, fontFamily: f.serifB, fontSize: 30, textAlign: 'center' },
  subtitulo: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', marginTop: 4, marginBottom: 8 },

  label: { color: c.creme, fontFamily: f.serifB, fontSize: 16, marginTop: 16, marginBottom: 8 },
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, backgroundColor: 'rgba(138,96,64,0.28)', borderWidth: 1, borderColor: c.borda, borderRadius: 20 },
  input: { flex: 1, height: 52, color: c.creme, fontFamily: f.sans, fontSize: 15 },

  verSenha: { color: c.dourado, fontFamily: f.sansB, fontSize: 13 },
  esqueci: { alignSelf: 'flex-end', marginTop: 12 },
  esqueciTexto: { color: c.douradoF, fontFamily: f.sans, fontSize: 14 },

  mensagem: { color: c.erro, fontFamily: f.sans, fontSize: 13, textAlign: 'center', marginTop: 12 },

  btnEntrar: { marginTop: 22, height: 54, backgroundColor: c.douradoF, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  btnEntrarTexto: { color: c.fundo, fontFamily: f.sansB, fontSize: 18 },

  cadastro: { marginTop: 18, alignItems: 'center' },
  cadastroTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14 },
  cadastroDestaque: { color: c.douradoF, fontFamily: f.sans },
});