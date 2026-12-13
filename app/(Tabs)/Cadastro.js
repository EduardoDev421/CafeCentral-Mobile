import { Image } from 'expo-image';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#BBA58C', borda: '#8A6040', erro: '#E5877A' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const Campo = ({ label, valor, onChange, placeholder, senha, visivel, onToggle, teclado }) => (
  <View>
    <Text style={s.label}>{label}</Text>
    <View style={s.inputBox}>
      <TextInput
        style={s.input}
        placeholder={placeholder}
        placeholderTextColor={c.suave}
        value={valor}
        onChangeText={onChange}
        secureTextEntry={senha && !visivel}
        keyboardType={teclado}
        autoCapitalize={senha || teclado === 'email-address' ? 'none' : 'words'}
        autoCorrect={false}
      />
      {senha ? (
        <TouchableOpacity onPress={onToggle} hitSlop={10}>
          <Text style={s.verSenha}>{visivel ? 'Ocultar' : 'Mostrar'}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  </View>
);

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [verSenha, setVerSenha] = useState(false);
  const [verConfirma, setVerConfirma] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const cadastrar = async () => {
    if (!nome.trim() || !email.trim() || !senha || !confirma) {
      setMensagem('Preencha todos os campos.');
      return;
    }
    if (senha.length < 8) {
      setMensagem('A senha precisa ter no mínimo 8 caracteres.');
      return;
    }
    if (senha !== confirma) {
      setMensagem('As senhas não coincidem.');
      return;
    }
    setMensagem('');
    try {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: senha,
        options: { data: { nome: nome.trim() } },
      });
      if (error) {
        setMensagem(error.message);
        return;
      }
      router.replace('/Login');
    } catch {
      setMensagem('Não foi possível conectar. Tente novamente.');
    }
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

          <Text style={s.bemVindo}>SEJA BEM-VINDO AO</Text>
          <Text style={s.titulo}>CADASTRO</Text>
          <View style={s.divisor}>
            <View style={s.divisorLinha} />
            <View style={s.divisorBolinha} />
            <View style={s.divisorLinha} />
          </View>
          <Text style={s.intro}>Crie sua conta e faça parte dessa experiência única.</Text>

          <View style={s.card}>
            <Image
              source={require('../../assets/images/cafe_central_logo_classic.png')}
              style={s.logo}
              contentFit="contain"
            />
            <Text style={s.cardTitulo}>Mais que café,</Text>
            <Text style={s.cardDestaque}>uma história.</Text>
            <View style={s.divisorMenor} />
            <Text style={s.cardTexto}>Faça seu cadastro e tenha acesso ao nosso cardápio, promoções e novidades em primeira mão.</Text>

            <Campo label="Nome:" valor={nome} onChange={setNome} placeholder="Digite seu nome" />
            <Campo label="E-mail:" valor={email} onChange={setEmail} placeholder="Digite seu e-mail" teclado="email-address" />
            <Campo label="Senha:" valor={senha} onChange={setSenha} placeholder="Mínimo 8 caracteres" senha visivel={verSenha} onToggle={() => setVerSenha((v) => !v)} />
            <Campo label="Confirmar Senha:" valor={confirma} onChange={setConfirma} placeholder="Repita sua senha" senha visivel={verConfirma} onToggle={() => setVerConfirma((v) => !v)} />

            {mensagem ? <Text style={s.mensagem}>{mensagem}</Text> : null}

            <TouchableOpacity style={s.btn} onPress={cadastrar}>
              <Text style={s.btnTexto}>Cadastrar</Text>
            </TouchableOpacity>

            <Link href="/Login" asChild>
              <TouchableOpacity style={s.login}>
                <Text style={s.loginTexto}>
                  Já tem uma conta? <Text style={s.loginDestaque}>Faça login aqui</Text>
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

  bemVindo: { color: c.creme, fontFamily: f.sansB, fontSize: 14, letterSpacing: 2, textAlign: 'center' },
  titulo: { color: c.douradoF, fontFamily: f.serifB, fontSize: 40, lineHeight: 48, letterSpacing: 2, textAlign: 'center', marginTop: 4 },
  divisor: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 14 },
  divisorLinha: { width: 60, height: 1, backgroundColor: c.douradoF },
  divisorBolinha: { width: 7, height: 7, marginHorizontal: 10, borderRadius: 4, backgroundColor: c.douradoF },
  intro: { color: c.creme, fontFamily: f.sans, fontSize: 15, lineHeight: 22, textAlign: 'center', paddingHorizontal: 16 },

  card: { width: '100%', marginTop: 28, padding: 22, backgroundColor: 'rgba(42,25,10,0.72)', borderWidth: 1, borderColor: c.douradoF, borderRadius: 26 },
  logo: { width: 90, height: 90, alignSelf: 'center', marginBottom: 8 },
  cardTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 28, lineHeight: 34, textAlign: 'center' },
  cardDestaque: { color: c.douradoF, fontFamily: f.serif, fontStyle: 'italic', fontSize: 28, lineHeight: 34, textAlign: 'center' },
  divisorMenor: { width: 60, height: 2, backgroundColor: c.douradoF, alignSelf: 'center', marginVertical: 12 },
  cardTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', marginBottom: 4 },

  label: { color: c.creme, fontFamily: f.serifB, fontSize: 16, marginTop: 16, marginBottom: 8 },
  inputBox: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, backgroundColor: 'rgba(138,96,64,0.28)', borderWidth: 1, borderColor: c.borda, borderRadius: 20 },
  input: { flex: 1, height: 52, color: c.creme, fontFamily: f.sans, fontSize: 15 },
  verSenha: { color: c.dourado, fontFamily: f.sansB, fontSize: 13 },

  mensagem: { color: c.erro, fontFamily: f.sans, fontSize: 13, textAlign: 'center', marginTop: 14 },

  btn: { marginTop: 22, height: 54, backgroundColor: c.douradoF, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  btnTexto: { color: c.fundo, fontFamily: f.sansB, fontSize: 18 },

  login: { marginTop: 18, alignItems: 'center' },
  loginTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14 },
  loginDestaque: { color: c.douradoF, fontFamily: f.sans },
});