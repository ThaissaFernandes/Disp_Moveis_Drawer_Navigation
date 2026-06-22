import React from 'react';
import { View, Text, FlatList } from 'react-native';
import styles from '../styles/styles';

export default function MusicasScreen() {
  const musicas = [
    {
      id: '1',
      titulo: 'Vienna',
      artista: 'Billy Joel',
      descricao: 'Uma reflexão sobre desacelerar a vida e valorizar o tempo.'
    },
    {
      id: '2',
      titulo: 'Piano Man',
      artista: 'Billy Joel',
      descricao: 'Histórias de pessoas comuns em um bar, cheias de emoção.'
    },
    {
      id: '3',
      titulo: 'Close To You',
      artista: 'Gracie Abrams',
      descricao: 'Uma música suave sobre saudade e conexão emocional.'
    },
    {
      id: '4',
      titulo: 'I Love You, I’m Sorry',
      artista: 'Gracie Abrams',
      descricao: 'Vulnerabilidade e arrependimentos em relacionamentos.'
    },
    {
      id: '5',
      titulo: 'Stressed Out',
      artista: 'Twenty One Pilots',
      descricao: 'Ansiedade da vida adulta e nostalgia da infância.'
    },
    {
      id: '6',
      titulo: 'Youngblood',
      artista: '5 Seconds of Summer',
      descricao: 'Intensidade emocional em um relacionamento conturbado.'
    },
    {
      id: '7',
      titulo: 'Talking to the Moon',
      artista: 'Bruno Mars',
      descricao: 'Solidão e esperança de conexão com alguém distante.'
    },
    {
      id: '8',
      titulo: 'Cruel Summer',
      artista: 'Taylor Swift',
      descricao: 'Um amor intenso vivido em segredo durante o verão.'
    },
    {
      id: '9',
      titulo: 'Feather',
      artista: 'Sabrina Carpenter',
      descricao: 'Libertação após um relacionamento tóxico.'
    },
    {
      id: '10',
      titulo: 'Sweater Weather',
      artista: 'The Neighbourhood',
      descricao: 'Amor e atmosfera nostálgica e fria.'
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎵 Músicas</Text>

      <FlatList
        data={musicas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitulo}>{item.titulo}</Text>

            <Text style={styles.label}>
              <Text style={styles.bold}>Artista: </Text>
              {item.artista}
            </Text>

            <Text style={styles.label}>
              <Text style={styles.bold}>Descrição: </Text>
              {item.descricao}
            </Text>
          </View>
        )}
      />
    </View>
  );
}