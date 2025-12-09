import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';

import LoginScreen from './screens/LoginScreen';
import ChatScreen from './screens/ChatScreen';
import { getUser } from './storage/auth';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const savedUser = await getUser();
      setUser(savedUser);
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={async () => {
      const u = await getUser();
      setUser(u);
    }} />;
  }

  return <ChatScreen user={user} onLogout={() => setUser(null)} />;
}
