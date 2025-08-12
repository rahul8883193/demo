import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';

const TicTacToe = () => {
  let initialArr = Array(9).fill(null);
  const [board, setBoard] = useState([...initialArr]);
  const [palyer, setPlayer] = useState('X');
  const [result, setResult] = useState<any>(null);

  const winComb = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  useEffect(() => {
    for (let combo of winComb) {
      const [a, b, c] = combo;
      if (board[a] == board[b] && board[a] == board[c]) {
        setResult(board[a]);
      }
    }
    if (!board.includes(null)) setResult('It is Draw');
  }, [...board]);

  const handlePlayer = (i: number) => {
    let temp = [...board];
    temp[i] = palyer;
    setBoard(temp);
    if (palyer == 'X') {
      setPlayer('O');
    } else {
      setPlayer('X');
    }
  };
  return (
    <View style={{flex: 1, justifyContent: 'center', alignSelf: 'center'}}>
      <Text
        style={{
          fontSize: 30,
          marginTop: 40,
          alignSelf: 'center',
        }}>
        Tic Tac Toe
      </Text>

      <Text
        style={{
          fontSize: 30,
          marginTop: 20,
          alignSelf: 'center',
        }}>
        Turn of {palyer}
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          height: 300,
          width: '90%',
        }}>
        {board.map((v, i) => {
          return (
            <TouchableOpacity
              disabled={!!v}
              onPress={() => handlePlayer(i)}
              style={{
                height: '33.33%',
                width: '33.33%',
                borderWidth: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{fontSize: 30}}>{v}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {result ? (
        <Text
          style={{
            fontSize: 30,
            marginTop: 40,
            alignSelf: 'center',
          }}>
          {result}
        </Text>
      ) : null}
      <TouchableOpacity
        onPress={() => {
          setResult('');
          setBoard([...initialArr]);
        }}>
        <Text>Reset</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  status: {
    fontSize: 20,
    marginBottom: 20,
    color: '#666',
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 300,
    height: 300,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 5,
  },
  square: {
    width: '33.33%',
    height: '33.33%',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  squareText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  resetButton: {
    marginTop: 20,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default TicTacToe;
