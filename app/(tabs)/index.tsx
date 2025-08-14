import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from "expo-router";

const Inicio = () => {
  const router = useRouter(); // Inicializa o roteador

  // Função para redirecionar para o carrinho
  function goJogoVelha() {
    router.push("/JogoVelha");
  }

  return (
    <View style={styles.container}>
      <ImageBackground source={require('../../assets/images/fundo.png')} style={styles.fundo} />
      <Text style={styles.title}>Jogo da Velha</Text>
      <View style={styles.grid}>
        <View style={[styles.linha, { top: '33%' }]} />
        <View style={[styles.linha, { top: '66%' }]} />
        <View style={[styles.linhaVertical, { left: '33%' }]} />
        <View style={[styles.linhaVertical, { left: '66%' }]} />
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText} onPress={goJogoVelha}>Iniciar Jogo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },

  fundo: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  grid: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },

  linha: {
    width: '100%',
    height: 2,
    backgroundColor: '#000',
  },

  linhaVertical: {
    position: 'absolute',
    height: '100%',
    width: 2,
    backgroundColor: '#000',
  },

  button: {
    backgroundColor: '#EC0000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default Inicio;