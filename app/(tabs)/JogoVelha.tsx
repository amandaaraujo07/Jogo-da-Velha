import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Modal } from 'react-native';
import { useRouter } from "expo-router";

export default function JogoVelha() {
  const router = useRouter();
  const goIndex = () => router.push("/");
  const goRegras = () => router.push("/regras");

  const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
  const [jogadorAtual, setJogadorAtual] = useState('X');
  const [mensagem, setMensagem] = useState('');
  const [corMensagem, setCorMensagem] = useState('black');
  const [modalVisible, setModalVisible] = useState(false);

  // pontuações adicionadas
  const [pontuacaoX, setPontuacaoX] = useState(0);
  const [pontuacaoO, setPontuacaoO] = useState(0);

  const azul = '#5c6bc0';
  const vermelho = '#f44336';

  const verificarVencedor = (tab) => {
    const combinacoesVencedoras = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < combinacoesVencedoras.length; i++) {
      const [a, b, c] = combinacoesVencedoras[i];
      if (tab[a] && tab[a] === tab[b] && tab[a] === tab[c]) {
        return tab[a];
      }
    }
    return null;
  };

  const trocarBotao = (indice) => {
    if (tabuleiro[indice] !== null || mensagem !== '') return;

    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[indice] = jogadorAtual;
    setTabuleiro(novoTabuleiro);

    const vencedor = verificarVencedor(novoTabuleiro);
    if (vencedor) {
      // incrementa pontuação correta
      if (vencedor === 'X') setPontuacaoX(prev => prev + 1);
      if (vencedor === 'O') setPontuacaoO(prev => prev + 1);

      setMensagem(`${vencedor} GANHOU`);
      setCorMensagem(vencedor === 'X' ? azul : vermelho);
      setModalVisible(true);
      return;
    }

    if (novoTabuleiro.every((celula) => celula !== null)) {
      setMensagem('DEU VELHA');
      setCorMensagem('#000');
      setModalVisible(true);
      return;
    }

    setJogadorAtual(prev => prev === 'X' ? 'O' : 'X');
  };

  const jogarNovamente = () => {
    setTabuleiro(Array(9).fill(null));
    setJogadorAtual('X');
    setMensagem('');
    setCorMensagem('black');
    setModalVisible(false);
  };

  // "Reiniciar" aqui também zera o placar (se quiser manter o placar, altere)
  const resetarJogo = () => {
    jogarNovamente();
    setPontuacaoX(0);
    setPontuacaoO(0);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/fundo.png')}
        style={styles.fundo}
      >
        {/* REGRAS */}
        <TouchableOpacity style={styles.regras} onPress={goRegras}>
          <Text style={styles.regrasTexto}>REGRAS</Text>
        </TouchableOpacity>

        {/* PLACAR: X | separador | caixa azul com scores | separador | O */}
        <View style={styles.placarContainer}>
          <View style={styles.placarItem}>
            <View style={[
              styles.bolinha,
              { backgroundColor: jogadorAtual === 'X' ? vermelho : '#fff' }
            ]}>
              <Text style={[styles.bolinhaTexto, { color: jogadorAtual === 'X' ? '#fff' : '#000' }]}>X</Text>
            </View>
          </View>

          <View style={styles.separador} />

          <View style={styles.placar}>
            <View style={styles.pontuacao}>
              <Text style={styles.pontuacaoText}>{pontuacaoX}</Text>
            </View>

            <View style={styles.divisor} />

            <View style={styles.pontuacao}>
              <Text style={styles.pontuacaoText}>{pontuacaoO}</Text>
            </View>
          </View>

          <View style={styles.separador} />

          <View style={styles.placarItem}>
            <View style={[
              styles.bolinha,
              { backgroundColor: jogadorAtual === 'O' ? vermelho : '#fff' }
            ]}>
              <Text style={[styles.bolinhaTexto, { color: jogadorAtual === 'O' ? '#fff' : '#000' }]}>O</Text>
            </View>
          </View>
        </View>

        {/* TABULEIRO */}
        <View style={styles.tabuleiro}>
          {tabuleiro.map((celula, indice) => (
            <TouchableOpacity
              key={indice}
              style={styles.celula}
              onPress={() => trocarBotao(indice)}
            >
              <Text style={[
                styles.celulaTexto,
                { color: celula === 'X' ? azul : (celula === 'O' ? vermelho : '#000') }
              ]}>
                {celula}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTÃO DE REINICIAR */}
        <TouchableOpacity style={styles.botaoReiniciar} onPress={resetarJogo}>
          <Text style={styles.reiniciarTexto}>⟳</Text>
        </TouchableOpacity>

        {/* MODAL DE FIM DE JOGO */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
        >
          <View style={styles.modal}>
            <View style={styles.modalBox}>
              <Text style={[styles.mensagemTexto, { color: corMensagem }]}>
                {mensagem}
              </Text>

              <TouchableOpacity style={styles.botaoMensagem} onPress={jogarNovamente}>
                <Text style={styles.botaoMensagemTexto}>Jogar novamente</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.botaoMensagem} onPress={resetarJogo}>
                <Text style={styles.botaoMensagemTexto}>Reiniciar jogo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoMensagem, { backgroundColor: '#ccc' }]}
                onPress={goIndex}
              >
                <Text style={[styles.botaoMensagemTexto, { color: '#000' }]}>Sair</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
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

  regras: {
    backgroundColor: '#c04c4cff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    margin: 30,
  },

  regrasTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff'
  },

  placarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 320,
    marginBottom: 18,
  },

  placarItem: {
    alignItems: 'center'
  },

  bolinha: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },

  bolinhaTexto: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  separador: {
    width: 2,
    height: 48,
    backgroundColor: '#000',
    marginHorizontal: 10,
    borderRadius: 1,
  },

  placar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5c6bc0',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },

  pontuacao: {
    minWidth: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pontuacaoText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },

  divisor: {
    width: 2,
    height: 26,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginHorizontal: 6,
    borderRadius: 1,
  },

  tabuleiro: {
    width: 250,
    height: 250,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#FFA726',
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 6,
  },

  celula: {
    width: '33.33%',
    height: '33.33%',
    borderWidth: 2,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  celulaTexto: {
    fontSize: 42,
    fontWeight: 'bold'
  },

  botaoReiniciar: {
    marginTop: 20,
    backgroundColor: '#000',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },

  reiniciarTexto: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },

  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 10,
    alignItems: 'center',
    width: 300,
  },

  mensagemTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },

  botaoMensagem: {
    backgroundColor: '#6D6FFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },

  botaoMensagemTexto: {
    color: '#000000ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
