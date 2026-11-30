import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { RutasStack } from '../navigators/types';
import { estilos } from './estilos';

export default function HomeScreen() {
  // La acción sube hasta el Stack, que contiene la pantalla Detail.
  const navegacion = useNavigation<NativeStackNavigationProp<RutasStack>>();
  return (
    <SafeAreaView style={estilos.pantalla} edges={['left', 'right', 'bottom']}>
      <View style={estilos.contenido}>
        <Text style={estilos.titulo}>Pantalla de inicio</Text>
        <Button title="Ir a detalles" onPress={() => navegacion.navigate('Detail')} />
      </View>
    </SafeAreaView>
  );
}
