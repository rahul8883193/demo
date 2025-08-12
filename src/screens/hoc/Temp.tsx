import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Hoc from './Hoc';

const Temp = () => {
  return (
    <View>
      <Text>temp</Text>
    </View>
  );
};

export default Hoc(Temp);

const styles = StyleSheet.create({});
