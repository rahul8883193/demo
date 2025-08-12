import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import Captcha from '../Captch/Captcha';
import Temp1 from '../hoc/Temp1';
import OtpInput from '../OTP/Otp';

const Home = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [message, setMessage] = useState('');
  const [list, setList] = useState<any>([]);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const navigation = useNavigation();

  const handleSend = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setList([...list, message]);
      setMessage(''); // Clear input after sending
    }
  };

  const toggleCheckbox = (itemId: number) => {
    setCheckedItems(
      checkedItems.includes(itemId)
        ? checkedItems?.filter(id => id !== itemId)
        : [...checkedItems, itemId],
    );
  };

  const handleDelete = (itemId: number) => {
    setList(list.filter(item => item !== itemId));
    setCheckedItems(checkedItems.filter(id => id !== itemId));
    // setlisetChseteckedItems(prev => prev.filter(id => id !== itemId));
  };

  const renderItem = ({item}: {item: string}) => {
    let isChecked = checkedItems.includes(item);
    return (
      <View style={[styles.listItem, isChecked && styles.listItemChecked]}>
        <TouchableOpacity
          style={[styles.checkbox, isChecked && styles.checkboxChecked]}
          onPress={() => toggleCheckbox(item)}
        />
        <Text style={[styles.itemText, isChecked && styles.itemTextChecked]}>
          {item}
        </Text>
        <TouchableOpacity
          style={[styles.deleteButton, isChecked && styles.deleteButtonChecked]}
          onPress={() => handleDelete(item)}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderItemChecked = ({item}: {item: string}) => {
    return (
      <View style={styles.checkedItemContainer}>
        <Text style={styles.checkedItemText}>{item}</Text>
      </View>
    );
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.contentContainer}>
        <Text
          style={[
            styles.title,
            {color: isDarkMode ? Colors.white : Colors.black},
          ]}>
          Welcome to Home Screen
        </Text>
        {/* otpppp */}
        <OtpInput length={6} onChangeOtp={() => {}} />
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 12,
            borderRadius: 8,
            marginBottom: 20,
            alignItems: 'center',
          }}
          onPress={() => navigation.navigate('Timer')}>
          <Text style={{color: 'white', fontWeight: 'bold', fontSize: 16}}>
            Play Tic Tac Toe
          </Text>
        </TouchableOpacity>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              setCheckedItems(list.map(item => item));
            }}>
            <Text style={styles.actionButtonText}>Select All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteAllButton]}
            onPress={() => {
              setCheckedItems([]);
              setList([]);
            }}>
            <Text style={styles.actionButtonText}>Delete All</Text>
          </TouchableOpacity>
        </View>
        <View style={{flex: 1, width: '100%'}}>
          <FlatList
            data={list}
            renderItem={renderItem}
            keyExtractor={item => item.toString()}
            style={styles.list}
          />
        </View>
        {/*  */}
      </View>
      <View style={styles.checkedItemsSection}>
        <Text style={styles.checkedItemsTitle}>Selected Items</Text>
        <FlatList
          data={checkedItems}
          renderItem={renderItemChecked}
          keyExtractor={item => item.toString()}
          style={styles.checkedList}
          contentContainerStyle={styles.checkedListContent}
        />
      </View>
      {/* Bottom Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            !message.trim() && styles.sendButtonDisabled,
          ]}
          onPress={handleSend}
          disabled={!message.trim()}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    paddingBottom: 20,
    marginBottom: Platform.OS === 'ios' ? 20 : 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#cccccc',
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    width: '100%',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  listItemChecked: {
    backgroundColor: '#f0f8ff',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  itemTextChecked: {
    color: '#007AFF',
    fontWeight: '500',
    textDecorationLine: 'line-through',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 4,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    opacity: 0.9,
  },
  deleteButtonChecked: {
    backgroundColor: '#FF6B6B',
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  deleteAllButton: {
    backgroundColor: '#FF3B30',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  checkedItemsSection: {
    flex: 0.5,
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 10,
  },
  checkedItemsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  checkedList: {
    width: '100%',
  },
  checkedListContent: {
    paddingHorizontal: 15,
  },
  checkedItemContainer: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 3,
    borderLeftColor: '#4CAF50',
  },
  checkedItemText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
});

export default Home;
