import React, {useEffect, useState, useRef} from 'react';
import {View, Text, Button, FlatList, StyleSheet} from 'react-native';

export default function FlatListTimer() {
  const [items, setItems] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Start a single global timer
    intervalRef.current = setInterval(() => {
      setItems(prevItems =>
        prevItems
          .map(item => ({...item, remaining: item.remaining - 1}))
          .filter(item => item.remaining > 0),
      );
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(intervalRef.current);
  }, []);

  const addItem = () => {
    const id = Date.now().toString();
    setItems(prev => [
      ...prev,
      {id, message: `Item ${prev.length + 1}`, remaining: 10},
    ]);
  };

  const renderItem = ({item}) => (
    <View style={styles.item}>
      <Text>{item.message}</Text>
      <Text>⏳ {item.remaining}s</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Button title="Add Item" onPress={addItem} />
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20, paddingTop: 60},
  list: {marginTop: 20},
  item: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#eee',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
