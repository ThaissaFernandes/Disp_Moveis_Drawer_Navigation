import React from 'react';
import { View, Text, FlatList } from 'react-native';
import styles from '../styles/styles';

export default function FilmesScreen() {
  const filmes = [
    { id: '1', titulo: 'Invocação do Mal', descricao: 'Investigação paranormal envolvendo uma entidade demoníaca.' },
    { id: '2', titulo: 'Hereditário', descricao: 'Segredos sombrios após uma tragédia familiar.' },
    { id: '3', titulo: 'Midsommar', descricao: 'Um festival que esconde rituais perturbadores.' },
    { id: '4', titulo: 'It: A Coisa', descricao: 'Uma entidade aterrorizante assombra crianças.' },
    { id: '5', titulo: 'O Iluminado', descricao: 'Um hotel isolado e a loucura crescente.' },
    { id: '6', titulo: 'A Bruxa', descricao: 'Uma família enfrenta forças sobrenaturais na floresta.' },
    { id: '7', titulo: 'Corra!', descricao: 'Um suspense psicológico com crítica social.' },
    { id: '8', titulo: 'Sorria', descricao: 'Uma maldição aterrorizante se espalha.' },
    { id: '9', titulo: 'O Telefone Preto', descricao: 'Um garoto sequestrado recebe ajuda sobrenatural.' },
    { id: '10', titulo: 'A Freira', descricao: 'Uma entidade demoníaca em um convento isolado.' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎬 Filmes</Text>

      <FlatList
        data={filmes}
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