import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { Link } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { supabase } from '../../lib/supabase';

const c = { fundo: '#2A190A', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#BBA58C', borda: '#8A6040', erro: '#E5877A', ok: '#9CCB8A' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

export default function EsqueceuSenha() {
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const enviar = async () => {
    if (enviando) return;
    if (!email.trim()) {
      setSucesso(false);
      setMensagem('Digite o e-mail da sua conta.');
      return;
    }
    setEnviando(true);
    setMensagem('');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: Linking.createURL('/RedefinirSenha'),
    });
    setEnviando(false);
    if (error) {
      setSucesso(false);
      setMensagem(error.status === 429 ? 'Só é possível enviar alguns e-mails por hora e o limite foi atingido. Aguarde um pouco e tente novamente.' : 'Não foi possível enviar o link. Tente novamente.');
      console.log('Erro ao enviar link:', error.message);
      return;
    }
    setSucesso(true);
    setMensagem('Se o e-mail estiver cadastrado, você receberá o link de redefinição. Atenção: só é possível pedir alguns links por hora.');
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

          <Text style={s.titulo}>Sem problemas,</Text>
          <Text style={s.destaque}>acontece.</Text>
          <View style={s.divisor} />
          <Text style={s.intro}>Informe o e-mail da sua conta e enviaremos um link para você criar uma nova senha.</Text>

          <View style={s.card}>
            <Text style={s.h1}>ESQUECEU A SENHA?</Text>
            <Text style={s.subtitulo}>Digite seu e-mail para receber o link de redefinição.</Text>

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

            {mensagem ? <Text style={[s.mensagem, { color: sucesso ? c.ok : c.erro }]}>{mensagem}</Text> : null}

            <TouchableOpacity style={[s.btn, enviando && { opacity: 0.6 }]} onPress={enviar} disabled={enviando}>
              <Text style={s.btnTexto}>{enviando ? 'Enviando...' : 'Enviar link'}</Text>
            </TouchableOpacity>

            <Link href="/Login" asChild>
              <TouchableOpacity style={s.voltar}>
                <Text style={s.voltarTexto}>
                  Lembrou da senha? <Text style={s.voltarDestaque}>Voltar ao login</Text>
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
  h1: { color: c.creme, fontFamily: f.serifB, fontSize: 24, textAlign: 'center' },
  subtitulo: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', marginTop: 4, marginBottom: 8 },

  label: { color: c.creme, fontFamily: f.serifB, fontSize: 16, marginTop: 16, marginBottom: 8 },
  inputBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, backgroundColor: 'rgba(138,96,64,0.28)', borderWidth: 1, borderColor: c.borda, borderRadius: 20 },
  input: { flex: 1, height: 52, color: c.creme, fontFamily: f.sans, fontSize: 15 },

  mensagem: { fontFamily: f.sans, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 14 },

  btn: { marginTop: 22, height: 54, backgroundColor: c.douradoF, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  btnTexto: { color: c.fundo, fontFamily: f.sansB, fontSize: 18 },

  voltar: { marginTop: 18, alignItems: 'center' },
  voltarTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14 },
  voltarDestaque: { color: c.douradoF, fontFamily: f.sans },
});