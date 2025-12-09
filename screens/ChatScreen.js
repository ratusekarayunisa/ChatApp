import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView
} from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from '../storage/auth';

export default function ChatScreen({ user, onLogout }) {
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);

  const CHAT_KEY = 'chatHistory';

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    const data = await AsyncStorage.getItem(CHAT_KEY);
    if (data) setChats(JSON.parse(data));
  };

  const saveChats = async (data) => {
    setChats(data);
    await AsyncStorage.setItem(CHAT_KEY, JSON.stringify(data));
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      text: message,
      sender: user.username
    };

    const updated = [...chats, newMsg];
    await saveChats(updated);
    setMessage('');
  };

  const renderItem = ({ item }) => {
    const isUser = item.sender === user.username;

    return (
      <View
        style={[
          styles.bubble,
          isUser ? styles.bubbleUser : styles.bubbleOther
        ]}
      >
        <Text style={styles.username}>{item.sender}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Grup Chat</Text>
          <TouchableOpacity
            onPress={async () => {
              await logout();
              onLogout();
            }}
          >
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* CHAT */}
        <FlatList
          data={chats}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10 }}
          keyboardShouldPersistTaps="handled"
        />

        {/* INPUT */}
        <View style={styles.inputBar}>
          <TextInput
            placeholder="Ketik pesan"
            style={styles.input}
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity onPress={sendMessage}>
            <Text style={styles.send}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#075E54',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  logout: {
    color: 'white'
  },

  /* ✅ BUBBLE CHAT */
  bubble: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 12,
    marginVertical: 6
  },
  bubbleUser: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
    borderTopRightRadius: 0
  },
  bubbleOther: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0
  },

  username: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#075E54'
  },
  text: {
    fontSize: 16
  },

  inputBar: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: 'white',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginRight: 8
  },
  send: {
    fontSize: 22,
    color: '#075E54'
  }
});
