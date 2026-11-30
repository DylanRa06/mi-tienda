import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { estilos } from './estilos';

export default function DetailScreen() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <Text style={estilos.titulo}>Detalles del producto</Text>
    </SafeAreaView>
  );
}
