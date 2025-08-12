import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';

const Timer = () => {
  const [time, setTime] = useState(10);
  let timer: any;
  const Timer = () => {
    let timeLeft = 10;
    timer = setInterval(() => {
      timeLeft--;

      if (timeLeft < 0) {
        clearInterval(timer);
        return;
      }
      setTime(timeLeft);
    }, 1000);
  };

  return (
    <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
      <Text>Timer</Text>
      <Text>{time}</Text>

      <TouchableOpacity
        onPress={() => {
          Timer();
        }}>
        <Text>Start Timer</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          clearInterval(timer);
          setTime(10);
        }}>
        <Text>Reset Timer</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Timer;

const styles = StyleSheet.create({});
