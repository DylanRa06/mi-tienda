import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import type { RutasTabs } from './types';

const Tab = createBottomTabNavigator<RutasTabs>();

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#2196f3',
      tabBarInactiveTintColor: 'gray',
      tabBarIcon: ({ focused, color, size }) => {
        const nombreIcono = route.name === 'InicioTab'
          ? (focused ? 'arrow-back-circle-sharp' : 'cube-outline')
          : (focused ? 'person' : 'person-outline');
        return <Ionicons name={nombreIcono} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="InicioTab" component={HomeScreen} options={{ title: 'Inicio' }} />
      <Tab.Screen name="PerfilTab" component={ProfileScreen} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}
