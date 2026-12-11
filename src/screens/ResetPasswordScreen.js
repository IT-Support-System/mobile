import React, { useEffect, useState } from 'react';
import { useSession } from '../auth/SessionContext';
import authService from '../auth/authService';
import { validateReset } from '../auth/validation';
import AuthInput from '../components/AuthInput';
import AuthLayout from '../components/AuthLayout';
import InlineMessage from '../components/InlineMessage';
import PrimaryButton from '../components/PrimaryButton';
import TextLink from '../components/TextLink';

export default function ResetPasswordScreen({ navigation, route }) {
  const { session } = useSession();
  const [token, setToken] = useState(route.params?.token || '');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [errors, setErrors] = useState({});
  const [requestError, setRequestError] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (route.params?.token) {
      setToken(route.params.token);
    }
  }, [route.params?.token]);

  async function handleReset() {
    const validation = validateReset(token, password, confirmation);
    setErrors(validation.errors);
    setRequestError('');
    setCompleted(false);
    if (!validation.isValid) {
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword(token.trim(), password);
      setCompleted(true);
      setPassword('');
      setConfirmation('');
    } catch (error) {
      setRequestError(error.message || 'Unable to reset your password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout title="Reset password" subtitle="Enter your reset code and choose a new password.">
      <InlineMessage
        message={completed ? 'Your password has been updated. You can now sign in.' : requestError}
        success={completed}
      />
      <AuthInput
        label="Reset code"
        value={token}
        onChangeText={setToken}
        error={errors.token}
        placeholder="Paste your reset code"
        autoCapitalize="none"
        autoComplete="off"
      />
      <AuthInput
        label="New password"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        placeholder="At least 8 characters"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <AuthInput
        label="Confirm new password"
        value={confirmation}
        onChangeText={setConfirmation}
        error={errors.confirmation}
        placeholder="Enter your new password again"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <PrimaryButton label="Update password" onPress={handleReset} loading={isLoading} />
      <TextLink
        label="Back to sign in"
        onPress={() => navigation.navigate(session ? 'Home' : 'Login')}
      />
    </AuthLayout>
  );
}
