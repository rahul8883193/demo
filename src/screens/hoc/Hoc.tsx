import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const Hoc = (Comp: any) => {
  return (props: any) => (
    <View>
      <Text>hiii</Text>
      <Text>hiii</Text>
      <Text>hiii</Text>
      <Text>hiii</Text>
      <Comp {...props} />
    </View>
  );
};

export default Hoc;

const styles = StyleSheet.create({});
