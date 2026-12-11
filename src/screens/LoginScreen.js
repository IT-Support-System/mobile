import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useSession } from '../auth/SessionContext';
import { validateLogin } from '../auth/validation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import InlineMessage from '../components/InlineMessage';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';
import { COLORS } from '../theme';

export default function LoginScreen({ navigation }) {
  const { signIn } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {
    const validation = validateLogin(email, password);
    setErrors(validation.errors);
    setRequestError('');
    if (!validation.isValid) {
      return;
    }

    setIsLoading(true);
    try {
      await signIn(email, password);
    } catch (error) {
      setRequestError(error.message || 'Unable to sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your account.">
      <InlineMessage message={requestError} />
      <AuthInput
        label="Email"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          if (Object.prototype.hasOwnProperty.call(errors, 'email')) {
            setErrors(validateLogin(value, password).errors);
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
          if (Object.prototype.hasOwnProperty.call(errors, 'password')) {
            setErrors(validateLogin(email, value).errors);
          }
        }}
        error={errors.password}
        placeholder="Your password"
        secureTextEntry
        autoComplete="password"
        textContentType="password"
      />
      <TextLink
        label="Forgot password?"
        onPress={() => navigation.navigate('ForgotPassword')}
      />
      <PrimaryButton label="Sign in" onPress={handleLogin} loading={isLoading} />
      <Text style={styles.prompt}>New here?</Text>
      <TextLink label="Create an account" onPress={() => navigation.navigate('Register')} />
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
