import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { PlayfairDisplay_600SemiBold, PlayfairDisplay_700Bold, useFonts } from '@expo-google-fonts/playfair-display';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { KeyboardAvoidingView, View } from 'react-native';
import 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthProvider } from '../../contexts/AuthContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // tamanho da barra de status (em cima) e dos botões do Android (embaixo)
  const insets = useSafeAreaInsets();
  const [fontesOk, erroFontes] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    PlayfairDisplay_600SemiBold,
    PlayfairDisplay_700Bold,
  });

  useEffect(() => {
    if (fontesOk || erroFontes) SplashScreen.hideAsync();
  }, [fontesOk, erroFontes]);

  if (!fontesOk && !erroFontes) return null;

  return (
    <AuthProvider>
      {/* encolhe o app quando o teclado abre, para não cobrir os campos */}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        {/* faixa de cima na cor do cabeçalho */}
        <View style={{ flex: 1, backgroundColor: '#AB886D', paddingTop: insets.top }}>
          {/* faixa de baixo escura, atrás dos botões do Android */}
          <View style={{ flex: 1, backgroundColor: '#2A190A', paddingBottom: insets.bottom }}>
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#412D1C' },
              }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      <StatusBar style="light" />
    </AuthProvider>
  );
}