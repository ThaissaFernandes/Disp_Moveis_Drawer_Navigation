import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#6A0DAD',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#6A0DAD',
  },

  texto: {
    fontSize: 16,
    lineHeight: 22,
  },

  label: {
  fontSize: 16,
  marginBottom: 5,
  color: '#333',
},

bold: {
    fontWeight: 'bold',
  },
});

export default styles;