import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import FilmesScreen from './components/FilmScreen';
import SeriesScreen from './components/TVShowScreen';
import MusicasScreen from './components/SongScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6A0DAD',
          },
          headerTintColor: '#FFF',
          drawerActiveTintColor: '#6A0DAD',
          drawerLabelStyle: {
            fontSize: 16,
            fontWeight: 'bold',
          },
        }}
      >
        <Drawer.Screen
          name="Filmes"
          component={FilmesScreen}
        />

        <Drawer.Screen
          name="Séries"
          component={SeriesScreen}
        />

        <Drawer.Screen
          name="Músicas"
          component={MusicasScreen}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}