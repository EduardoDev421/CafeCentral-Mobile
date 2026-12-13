import { ActivityIndicator, View } from 'react-native';
import { Redirect, useGlobalSearchParams, usePathname } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';

export default function RotaProtegida({ children }) {
  const { session, loading } = useAuth();
  const pathname = usePathname();
  const params = useGlobalSearchParams();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#412D1C' }}>
        <ActivityIndicator size="large" color="#D99545" />
      </View>
    );
  }

  if (!session) {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => typeof v === 'string')
    ).toString();
    const destino = query ? `${pathname}?${query}` : pathname;

    return <Redirect href={{ pathname: '/Login', params: { redirect: destino } }} />;
  }

  return children;
}