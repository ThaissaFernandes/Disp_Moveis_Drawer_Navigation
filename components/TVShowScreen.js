import React from 'react';
import { View, Text, FlatList } from 'react-native';
import styles from '../styles/styles';

export default function SeriesScreen() {
  const series = [
    { id: '1', titulo: 'A Maldição da Residência Hill', descricao: 'Eventos sobrenaturais em uma casa assombrada.' },
    { id: '2', titulo: 'A Queda da Casa de Usher', descricao: 'Mistério e tragédia em uma família sombria.' },
    { id: '3', titulo: 'Missa da Meia-Noite', descricao: 'Fenômenos estranhos em uma ilha isolada.' },
    { id: '4', titulo: 'From', descricao: 'Uma cidade onde ninguém consegue sair.' },
    { id: '5', titulo: 'Marianne', descricao: 'Uma escritora enfrenta o terror que criou.' },
    { id: '6', titulo: 'The Walking Dead', descricao: 'Sobrevivência em um apocalipse zumbi.' },
    { id: '7', titulo: 'Archive 81', descricao: 'Fitas antigas revelam um culto sombrio.' },
    { id: '8', titulo: 'Stranger Things', descricao: 'Criaturas e dimensões alternativas.' },
    { id: '9', titulo: 'Penny Dreadful', descricao: 'Monstros clássicos e horror gótico.' },
    { id: '10', titulo: 'The Last of Us', descricao: 'Mundo devastado por infecção mortal.' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📺 Séries</Text>

      <FlatList
        data={series}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{item.titulo}</Text>
            <Text style={styles.texto}>{item.descricao}</Text>
          </View>
        )}
      />
    </View>
  );
}