import AsyncStorage from '@react-native-async-storage/async-storage';

const SESSION_STORAGE_KEY = '@auth-mobile-app/session';

export async function readSession() {
  const storedValue = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
  if (!storedValue) {
    return null;
  }

  let session;
  try {
    session = JSON.parse(storedValue);
  } catch {
    throw new Error('The saved session is unreadable. Clear app data and sign in again.');
  }

  if (!session || typeof session.token !== 'string' || !session.token) {
    throw new Error('The saved session is invalid. Clear app data and sign in again.');
  }
  return session;
}

export async function writeSession(session) {
  await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
}
