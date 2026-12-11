import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS } from '../theme';

export default function StartupScreen({ isLoading, error, onRetry }) {
  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator color={COLORS.link} size="large" />
      ) : (
        <>
          <Text style={styles.title}>Could not load your session</Text>
          <Text style={styles.message}>{error}</Text>
          <PrimaryButton label="Try again" onPress={onRetry} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
});
