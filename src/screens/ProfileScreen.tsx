import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './estilos';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <Text style={estilos.titulo}>Mi Perfil</Text>
    </SafeAreaView>
  );
}
