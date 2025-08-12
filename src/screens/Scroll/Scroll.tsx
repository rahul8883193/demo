import React, {useRef} from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

const {width: screenWidth, height} = Dimensions.get('window');

export default function Scroll() {
  const buttonWidth = useRef(new Animated.Value(screenWidth - 40)).current;
  const borderRadius = useRef(new Animated.Value(12)).current;
  const scrollOffsetY = useRef(0);
  const lastScrollTime = useRef(Date.now());
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const isCircle = useRef(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentY = event.nativeEvent.contentOffset.y;
    const currentTime = Date.now();

    const deltaY = Math.abs(currentY - scrollOffsetY.current);
    const deltaTime = currentTime - lastScrollTime.current;

    const velocity = deltaY / deltaTime;

    scrollOffsetY.current = currentY;
    lastScrollTime.current = currentTime;

    // Shrink to circle only on fast scroll
    if (velocity > 2 && !isCircle.current) {
      isCircle.current = true;
      Animated.parallel([
        Animated.timing(buttonWidth, {
          toValue: 60,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(borderRadius, {
          toValue: 30,
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start();
    }

    // Reset after scroll stops
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      if (isCircle.current) {
        isCircle.current = false;
        Animated.parallel([
          Animated.timing(buttonWidth, {
            toValue: screenWidth - 40,
            duration: 250,
            useNativeDriver: false,
          }),
          Animated.timing(borderRadius, {
            toValue: 12,
            duration: 250,
            useNativeDriver: false,
          }),
        ]).start();
      }
    }, 250);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{paddingBottom: 120}}>
        {[...Array(30)].map((_, index) => (
          <View key={index} style={styles.box}>
            <Text style={styles.text}>Item {index + 1}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Animated Bottom Button */}
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            width: buttonWidth,
            borderRadius: borderRadius,
          },
        ]}>
        <Text style={styles.buttonText}>Tap Me</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  box: {
    height: height * 0.2,
    backgroundColor: '#eee',
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
  },
  buttonContainer: {
    // position: 'absolute',
    bottom: 20,
    height: 60,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    // left: 20,
    alignSelf: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
