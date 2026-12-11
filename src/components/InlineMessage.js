import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';

export default function InlineMessage({ message, success = false }) {
  if (!message) {
    return null;
  }

  return (
    <View style={[styles.container, success ? styles.success : styles.notice]}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginBottom: 16,
    padding: 12,
  },
  success: {
    backgroundColor: COLORS.highlight,
  },
  notice: {
    backgroundColor: COLORS.surface,
  },
  text: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
});
