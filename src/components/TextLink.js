import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS } from '../theme';

export default function TextLink({ label, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.container}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 13,
  },
  text: {
    color: COLORS.link,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
