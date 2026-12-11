import React, { useState } from 'react';
import { useSession } from '../auth/SessionContext';
import authService from '../auth/authService';
import { validateEmail } from '../auth/validation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import InlineMessage from '../components/InlineMessage';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';

export default function ForgotPasswordScreen({ navigation }) {
  const { session } = useSession();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleRequestReset() {
    const validationError = validateEmail(email);
    setEmailError(validationError);
    setRequestError('');
    setSent(false);
    if (validationError) {
      return;
    }

    setIsLoading(true);
    try {
      await authService.requestPasswordReset(email.trim());
      setSent(true);
    } catch (error) {
      setRequestError(error.message || 'Unable to submit the request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="Enter your email and we will send reset instructions if an account matches."
    >
      <InlineMessage
        message={sent
          ? 'If an account matches that email, reset instructions have been sent.'
          : requestError}
        success={sent}
      />
      <AuthInput
        label="Email"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          if (emailError) setEmailError('');
        }}
        error={emailError}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
      />
      <PrimaryButton
        label="Send reset instructions"
        onPress={handleRequestReset}
        loading={isLoading}
      />
      <TextLink
        label="I have a reset code"
        onPress={() => navigation.navigate('ResetPassword')}
      />
      <TextLink
        label="Back to sign in"
        onPress={() => navigation.navigate(session ? 'Home' : 'Login')}
      />
    </AuthLayout>
  );
}
