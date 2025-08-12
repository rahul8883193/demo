// CaptchaSlider.js
import React, {useRef, useState} from 'react';
import {View, Text, StyleSheet, Animated, PanResponder} from 'react-native';

export default function Captcha({onVerified}) {
  const sliderWidth = 300;
  const sliderHeight = 50;
  const circleSize = 50;
  const animatedX = useRef(new Animated.Value(0)).current;
  const [verified, setVerified] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        !verified && Math.abs(gesture.dx) > 5,
      onPanResponderMove: (_, gesture) => {
        if (!verified) {
          const newX = Math.max(
            0,
            Math.min(gesture.dx, sliderWidth - circleSize),
          );
          animatedX.setValue(newX);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        const successThreshold = sliderWidth - circleSize - 5;
        if (gesture.dx >= successThreshold) {
          Animated.timing(animatedX, {
            toValue: sliderWidth - circleSize,
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            setVerified(true);
            onVerified?.();
          });
        } else {
          Animated.spring(animatedX, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <View style={styles.container}>
      <View style={[styles.slider, {width: sliderWidth, height: sliderHeight}]}>
        <Text style={styles.label}>
          {verified ? 'Verified ✅' : 'Slide to verify'}
        </Text>
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.sliderCircle,
            {
              width: circleSize,
              height: circleSize,
              transform: [{translateX: animatedX}],
              backgroundColor: verified ? '#4caf50' : '#2196f3',
            },
          ]}>
          <Text style={styles.arrow}>{verified ? '✔️' : '➡️'}</Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 40,
  },
  slider: {
    backgroundColor: '#eee',
    borderRadius: 30,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  sliderCircle: {
    position: 'absolute',
    top: 0,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  arrow: {
    fontSize: 20,
    color: '#fff',
  },
  label: {
    textAlign: 'center',
    color: '#555',
  },
});
