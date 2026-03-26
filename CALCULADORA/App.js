import * as React from 'react'
import { StyleSheet, View } from 'react-native';
import { Provider as PaperProvider, Button, Text } from 'react-native-paper';

export default function App() {
  
  const [valor, setValor] = React.useState('');

  const adicionarNumero = (num) => {
  setValor(valor + num);
};

const limpar = () => {
  setValor('');
};

const calcular = () => {
  try {
    const resultado = eval(valor);
    setValor(String(resultado));
  } catch {
    setValor('Erro');
  }
};
  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.display}>
          <Text variant="headlineLarge">
            {valor || '0'}
          </Text>
        </View>

        <View style={styles.row}>
          <Button mode="contained" onPress={() => adicionarNumero('7')}>7</Button>
          <Button mode="contained" onPress={() => adicionarNumero('8')}>8</Button>
          <Button mode="contained" onPress={() => adicionarNumero('9')}>9</Button>
          <Button mode="contained" onPress={() => adicionarNumero('/')}>/</Button>
        </View>

        <View style={styles.row}>
          <Button mode="contained" onPress={() => adicionarNumero('4')}>4</Button>
          <Button mode="contained" onPress={() => adicionarNumero('5')}>5</Button>
          <Button mode="contained" onPress={() => adicionarNumero('6')}>6</Button>
          <Button mode="contained" onPress={() => adicionarNumero('*')}>*</Button>
        </View>

        <View style={styles.row}>
          <Button mode="contained" onPress={() => adicionarNumero('1')}>1</Button>
          <Button mode="contained" onPress={() => adicionarNumero('2')}>2</Button>
          <Button mode="contained" onPress={() => adicionarNumero('3')}>3</Button>
          <Button mode="contained" onPress={() => adicionarNumero('-')}>-</Button>
        </View>

        <View style={styles.row}>
          <Button mode="contained" onPress={() => adicionarNumero('0')}>0</Button>
          <Button mode="contained" onPress={limpar}>C</Button>
          <Button mode="contained" onPress={calcular}>=</Button>
          <Button mode="contained" onPress={() => adicionarNumero('+')}>+</Button>

        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 10,
  },
  display: {
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});