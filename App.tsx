import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DrawerNavigator from './src/navigators/DrawerNavigator';
import DetailScreen from './src/screens/DetailScreen';
import type { RutasStack } from './src/navigators/types';

const Stack = createNativeStackNavigator<RutasStack>();

export default function App() {
  return (
    <GestureHandlerRootView style={estilos.contenedor}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator>
            <Stack.Screen name="MainDrawer" component={DrawerNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalles del producto' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const estilos = StyleSheet.create({ contenedor: { flex: 1 } });
