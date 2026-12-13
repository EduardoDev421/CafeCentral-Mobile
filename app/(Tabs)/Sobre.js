import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { icones } from '../../constants/icones';

const c = { fundo: '#412D1C', escuro: '#2A190A', clara: '#5A3B23', dourado: '#E4AD76', douradoF: '#D99545', creme: '#F4E5D0', suave: '#D8C1A7', borda: '#8A6040' };
const f = { serif: 'PlayfairDisplay_600SemiBold', serifB: 'PlayfairDisplay_700Bold', sans: 'Inter_400Regular', sansB: 'Inter_600SemiBold' };

const VALORES = [
  { svg: icones.cafe, titulo: 'QUALIDADE', texto: 'Selecionamos os melhores grãos e ingredientes para garantir o melhor sabor em cada detalhe' },
  { svg: icones.coracao, titulo: 'ACOLHIMENTO', texto: 'Um espaço feito para receber bem, com atendimento cordial e ambiente aconchegante' },
  { svg: icones.tradicao, titulo: 'TRADIÇÃO', texto: 'Receitas que passam de geração em geração, mantendo viva a essência do bom café.' },
];

const JORNADA = [
  { ano: '2020', svg: icones.grao, titulo: 'FUNDAÇÃO', texto: 'O Café Central nasceu com o sonho de oferecer cafés especiais e criar conexões.' },
  { ano: '2022', svg: icones.cafeteria, titulo: 'PRIMEIRO ESPAÇO', texto: 'Inauguramos nossa primeira cafeteria, um lugar para chamar de lar.' },
  { ano: '2024', svg: icones.copo, titulo: 'NOVOS SABORES', texto: 'Ampliamos nosso cardápio com novas bebidas, lanches e experiências para você.' },
  { ano: '2026', svg: icones.comunidade, titulo: 'CAFÉ CENTRAL HOJE', texto: 'Seguimos crescendo e fazendo parte dos melhores momentos dos nossos clientes.' },
];

const Divisor = () => (
  <View style={s.divisor}>
    <View style={s.divisorLinha} />
    <View style={s.divisorBolinha} />
    <View style={s.divisorLinha} />
  </View>
);

const TituloSecao = ({ children }) => (
  <View style={{ alignItems: 'center' }}>
    <Text style={s.tituloSecao}>{children}</Text>
    <View style={s.tituloLinha} />
  </View>
);

export default function Sobre() {
  return (
    <ScrollView style={s.tela}>
      <Header ativo="sobre" />

      {/* BANNER */}
      <ImageBackground source={require('../../assets/images/MiniBackGroundSobre.png')} style={s.banner}>
        <LinearGradient colors={['rgba(65,45,28,0)', 'rgba(65,45,28,0.5)', c.fundo]} locations={[0, 0.55, 1]} style={StyleSheet.absoluteFill} />
        <View style={{ alignItems: 'center', padding: 20 }}>
          <Text style={s.bannerH1}>MAIS QUE CAFÉ,</Text>
          <Text style={s.bannerH2}>UMA HISTÓRIA.</Text>
          <Divisor />
          <Text style={s.bannerP}>Tradição, sabor e bons momentos</Text>
          <Text style={s.bannerP}>que fazem parte do seu dia.</Text>
        </View>
      </ImageBackground>

      {/* NOSSA HISTÓRIA */}
      <View style={s.cardHistoria}>
        <Image source={require('../../assets/images/ImagemSobre.png')} style={s.historiaImg} contentFit="cover" />
        <Text style={s.historiaTitulo}>NOSSA HISTÓRIA</Text>
        <View style={s.historiaLinha} />
        <Text style={s.historiaTexto}>
          No Café Central, transformamos grãos selecionados em experiências memoráveis. Oferecemos cafés especiais, bebidas artesanais e um cardápio completo de lanches e sobremesas, unindo tradição e modernidade em cada xícara servida.
        </Text>
        <Text style={s.historiaTexto}>
          Seja para uma pausa relaxante em nosso espaço ou para levar o melhor sabor com você, nosso compromisso é com a qualidade e o acolhimento. Venha nos visitar e descubra por que somos o ponto de encontro favorito da cidade.
        </Text>
      </View>

      {/* O QUE NOS REPRESENTA */}
      <View style={s.secao}>
        <TituloSecao>O QUE NOS REPRESENTA</TituloSecao>
        <View style={{ marginTop: 24, gap: 16 }}>
          {VALORES.map((v) => (
            <View key={v.titulo} style={s.valor}>
              <View style={s.valorIcone}>
                <Image source={v.svg} style={{ width: 46, height: 46 }} contentFit="contain" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.valorTitulo}>{v.titulo}</Text>
                <Text style={s.valorTexto}>{v.texto}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* NOSSA JORNADA */}
      <View style={[s.secao, { marginTop: 40 }]}>
        <TituloSecao>NOSSA JORNADA</TituloSecao>
        <View style={{ marginTop: 32, gap: 40 }}>
          {JORNADA.map((j) => (
            <View key={j.ano} style={s.jornadaItem}>
              <Text style={s.jornadaAno}>{j.ano}</Text>
              <View style={s.jornadaPonto}>
                <View style={s.jornadaPontoInterno}>
                  <Image source={j.svg} style={{ width: 26, height: 26 }} contentFit="contain" />
                </View>
              </View>
              <Text style={s.jornadaTitulo}>{j.titulo}</Text>
              <Text style={s.jornadaTexto}>{j.texto}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* CHAMADA PARA O CARDÁPIO */}
      <View style={s.chamada}>
        <Image
          source={require('../../assets/images/CCardapioBackground.png')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <Text style={s.chamadaTitulo}>VENHA CONHECER O CAFÉ CENTRAL</Text>
        <Text style={s.chamadaTexto}>um café, uma história e muitos momentos.</Text>
        <Divisor />
        <Link href="/Cardapio" asChild>
          <TouchableOpacity style={s.botao} activeOpacity={0.8}>
            <Text style={s.botaoTexto}>CONHEÇA NOSSO CARDÁPIO</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <Footer />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: c.fundo },

  // banner
  banner: { height: 300, justifyContent: 'center', backgroundColor: c.fundo },
  bannerH1: { color: c.creme, fontFamily: f.serif, fontSize: 28, textAlign: 'center' },
  bannerH2: { color: c.douradoF, fontFamily: f.serif, fontSize: 24, textAlign: 'center' },
  bannerP: { color: c.suave, fontFamily: f.sans, fontSize: 15, textAlign: 'center' },
  divisor: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  divisorLinha: { width: 65, height: 1, backgroundColor: c.douradoF },
  divisorBolinha: { width: 7, height: 7, marginHorizontal: 10, borderRadius: 4, backgroundColor: c.douradoF },

  // nossa história
  cardHistoria: { marginHorizontal: 15, marginTop: -20, padding: 15, backgroundColor: c.clara, borderWidth: 2, borderColor: c.borda, borderRadius: 20, zIndex: 10 },
  historiaImg: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  historiaTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 24, textAlign: 'center' },
  historiaLinha: { width: 100, height: 2, alignSelf: 'center', marginTop: 8, backgroundColor: c.douradoF },
  historiaTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 21, marginTop: 16, textAlign: 'center' },

  // seções
  secao: { marginTop: 50, paddingHorizontal: 20 },
  tituloSecao: { color: c.creme, fontFamily: f.serif, fontSize: 24, textAlign: 'center' },
  tituloLinha: { width: 200, height: 2, marginTop: 10, backgroundColor: c.douradoF },

  // o que nos representa
  valor: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: c.clara, borderWidth: 2, borderColor: c.borda, borderRadius: 12 },
  valorIcone: { width: 70, height: 70, marginRight: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: c.escuro, borderWidth: 1, borderColor: c.douradoF, borderRadius: 35 },
  valorTitulo: { color: c.dourado, fontFamily: f.serif, fontSize: 18, marginBottom: 6 },
  valorTexto: { color: c.creme, fontFamily: f.sans, fontSize: 13, lineHeight: 19 },

  // jornada
  jornadaItem: { alignItems: 'center' },
  jornadaAno: { color: c.douradoF, fontFamily: f.sansB, fontSize: 16, marginBottom: 8 },
  jornadaPonto: { width: 65, height: 65, alignItems: 'center', justifyContent: 'center', backgroundColor: c.douradoF, borderRadius: 33 },
  jornadaPontoInterno: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: c.creme, borderRadius: 21 },
  jornadaTitulo: { color: c.douradoF, fontFamily: f.serif, fontSize: 18, marginTop: 16, marginBottom: 6, textAlign: 'center' },
  jornadaTexto: { color: c.creme, fontFamily: f.sans, fontSize: 14, lineHeight: 20, textAlign: 'center', maxWidth: 280 },

  // chamada para o cardápio
  chamada: {alignItems: 'center', marginHorizontal: 15, marginTop: 60, marginBottom: 50, paddingVertical: 30, paddingHorizontal: 20, backgroundColor: c.escuro, borderRadius: 12, overflow: 'hidden' },
  chamadaTitulo: { color: c.creme, fontFamily: f.serif, fontSize: 19, textAlign: 'center', marginBottom: 10 },
  chamadaTexto: { color: c.suave, fontFamily: f.sans, fontSize: 14, textAlign: 'center' },
  botao: { marginTop: 6, paddingVertical: 12, paddingHorizontal: 26, borderRadius: 999, backgroundColor: c.douradoF },
  botaoTexto: { color: c.escuro, fontFamily: f.sansB, fontSize: 14 },
});