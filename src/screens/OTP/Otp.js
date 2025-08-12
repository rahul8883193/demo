import React, {useRef} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';

const OtpInput = ({length = 6, onChangeOtp}) => {
  const inputs = useRef([]);
  const [otp, setOtp] = React.useState(new Array(length).fill(''));

  const handleChangeText = (text, index) => {
    if (/^\d$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);
      onChangeOtp?.(newOtp.join(''));

      // Move to next input
      if (index < length - 1) {
        inputs.current[index + 1].focus();
      }
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace') {
      let temp = [...otp];
      temp[index] = '';
      setOtp(temp);
      if (index) inputs.current[index - 1].focus();
    }
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={ref => (inputs.current[index] = ref)}
          value={digit}
          onChangeText={text => handleChangeText(text, index)}
          onKeyPress={e => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          style={styles.input}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  input: {
    borderBottomWidth: 2,
    borderColor: '#333',
    fontSize: 24,
    textAlign: 'center',
    width: 40,
    height: 50,
  },
});

export default OtpInput;
