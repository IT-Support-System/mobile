import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSession } from '../auth/SessionContext';
import AuthLayout from '../components/AuthLayout';
import InlineMessage from '../components/InlineMessage';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS } from '../theme';

export default function HomeScreen() {
  const { session, signOut } = useSession();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSignOut() {
    setError('');
    setIsLoading(true);
    try {
      await signOut();
    } catch (signOutError) {
      setError(signOutError.message || 'Unable to sign out. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  const displayName = session?.user?.name || session?.user?.email || 'You';

  return (
    <AuthLayout title="You’re signed in" subtitle={`Welcome, ${displayName}.`}>
      <View style={styles.card}>
        <Text style={styles.cardText}>Your session is securely saved on this device.</Text>
      </View>
      <InlineMessage message={error} />
      <PrimaryButton label="Sign out" onPress={handleSignOut} loading={isLoading} secondary />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.highlight,
    borderRadius: 10,
    marginBottom: 20,
    padding: 16,
  },
  cardText: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
  },
});
