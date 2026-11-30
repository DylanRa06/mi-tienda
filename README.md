# Mi tienda — estructuras de navegación

Ejercicio de los videos de clase con React Navigation: Stack → Drawer → Tabs. Se mantiene esta biblioteca para seguir al profesor.

## Ejecutar en PowerShell

```powershell
npm.cmd install
npx.cmd expo start --clear
```

En Git Bash usa `npm install` y `npx expo start --clear`.

## Archivos

- `App.tsx`: un NavigationContainer y Stack con MainDrawer y Detail. GestureHandlerRootView permite los gestos; SafeAreaProvider informa las áreas seguras.
- `src/navigators/DrawerNavigator.tsx`: menú lateral con Panel Principal.
- `src/navigators/TabNavigator.tsx`: pestañas Inicio y Perfil, iconos Ionicons y colores activo/inactivo.
- `src/navigators/types.ts`: tipos de las rutas; evita usar any.
- `src/screens`: pantallas Inicio, Detalle y Perfil; estilos y variables en español.

Los componentes conservan nombres de la clase (HomeScreen, DetailScreen, ProfileScreen, TabNavigator, DrawerNavigator). El archivo original vacío `src/screems/HomeScreem` no se utiliza; el código está en `src/screens` con extensión `.tsx`.

## Probar en el celular

1. Escanear el QR en Expo Go: aparece Panel Principal y las pestañas Inicio/Perfil.
2. En Inicio, pulsar Ir a detalles: aparece Detalles del producto sin pestañas ni menú lateral.
3. Volver con la flecha o botón Atrás: regresa a Inicio.
4. Pulsar Perfil: aparece Mi Perfil; los iconos cambian al seleccionar cada pestaña.
5. Abrir el menú con el botón de tres líneas o deslizando desde la izquierda.
6. Seleccionar Panel Principal para cerrar el menú y regresar a las pestañas.

No se añadieron catálogo, carrito ni pagos: las pantallas son las demostraciones de navegación de clase.

## Verificación

```bash
npx tsc --noEmit
npx expo lint
npx expo export --platform android
```

Las extensiones/snippets del editor que muestra el profesor son opcionales y no forman parte de la aplicación.
