import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user';

export const login = async (username, password) => {
  if (!username || !password) return false;

  const user = { username };
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  return true;
};

export const getUser = async () => {
  const data = await AsyncStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
};

export const logout = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};
