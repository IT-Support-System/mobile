import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useSession } from '../auth/SessionContext';
import { validateRegistration } from '../auth/validation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import InlineMessage from '../components/InlineMessage';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';
import { COLORS } from '../theme';

export default function RegisterScreen({ navigation }) {
  const { register } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleRegister() {
    const validation = validateRegistration(email, password, confirmation);
    setErrors(validation.errors);
    setRequestError('');
    if (!validation.isValid) {
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password);
    } catch (error) {
      setRequestError(error.message || 'Unable to create your account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout title="Create account" subtitle="Use your email to get started.">
      <InlineMessage message={requestError} />
      <AuthInput
        label="Email"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          if (Object.keys(errors).length) {
            setErrors(validateRegistration(value, password, confirmation).errors);
          }
        }}
        error={errors.email}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
      />
      <AuthInput
        label="Password"
        value={password}
        onChangeText={(value) => {
          setPassword(value);
          if (Object.keys(errors).length) {
            setErrors(validateRegistration(email, value, confirmation).errors);
          }
        }}
        error={errors.password}
        placeholder="At least 8 characters"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <AuthInput
        label="Confirm password"
        value={confirmation}
        onChangeText={(value) => {
          setConfirmation(value);
          if (Object.keys(errors).length) {
            setErrors(validateRegistration(email, password, value).errors);
          }
        }}
        error={errors.confirmation}
        placeholder="Enter your password again"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <PrimaryButton label="Create account" onPress={handleRegister} loading={isLoading} />
      <Text style={styles.prompt}>Already have an account?</Text>
      <TextLink label="Back to sign in" onPress={() => navigation.navigate('Login')} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  prompt: {
    color: COLORS.text,
    fontSize: 15,
    marginTop: 24,
    textAlign: 'center',
  },
});
