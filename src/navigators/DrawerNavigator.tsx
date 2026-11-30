import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import type { RutasDrawer } from './types';

const Drawer = createDrawerNavigator<RutasDrawer>();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Principal" component={TabNavigator} options={{ title: 'Panel Principal' }} />
    </Drawer.Navigator>
  );
}
