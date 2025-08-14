import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, ScrollView, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";

const Regras = () => {
  const router = useRouter(); // Inicializa o roteador

  // Função para redirecionar para o carrinho
  function goJogoVelha() {
    router.push("/JogoVelha");
  }

  return (
    <ScrollView>
      <View style={styles.container}>
        <ImageBackground
          source={require('../../assets/images/fundo.png')}
          style={styles.fundo}
        >
          <View style={styles.topo}>
            <TouchableOpacity onPress={goJogoVelha}>
              <Ionicons name="arrow-back" size={28} color="#000" />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.titulo}>REGRAS</Text>
            <ScrollView contentContainerStyle={styles.textoBox}>
              <Text style={styles.texto}>
                - Determine um critério para iniciar o jogo. {'\n\n'}
                - O jogador escolhe um posicionamento no tabuleiro, ou seja, um número de 1 a 9 e responde ao desafio proposto referente àquele posicionamento. {'\n\n'}
                - As respostas estão guardadas no próprio tabuleiro. Confira! Se a resposta estiver correta, coloque seu marcador no local escolhido no tabuleiro. Se a resposta estiver equivocada, quem coloca o marcador é seu adversário. {'\n\n'}
                - Os jogadores jogam alternadamente, uma marcação por vez, numa lacuna que esteja vazia.  {'\n\n'}
                - O objetivo é conseguir três círculos ou três xis em linha, quer horizontal, vertical ou diagonal, e ao mesmo tempo, quando possível, impedir o adversário de ganhar na próxima jogada.
              </Text>
            </ScrollView>
          </View>
        </ImageBackground>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  fundo: {
    flex: 1,
    resizeMode: 'cover',
    paddingHorizontal: 20,
    paddingTop: 50,
    width: '100%',
    height: '100%',
  },

  topo: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#5c6bc0',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },

  textoBox: {
    paddingBottom: 20,
  },

  texto: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    textAlign: 'justify',
  },
});

export default Regras;