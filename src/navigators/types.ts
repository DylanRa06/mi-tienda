import type { NavigatorScreenParams } from '@react-navigation/native';

export type RutasTabs = {
  InicioTab: undefined;
  PerfilTab: undefined;
};

export type RutasDrawer = {
  Principal: NavigatorScreenParams<RutasTabs> | undefined;
};

export type RutasStack = {
  MainDrawer: NavigatorScreenParams<RutasDrawer> | undefined;
  Detail: undefined;
};
