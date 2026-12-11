import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SessionProvider, useSession } from './src/auth/SessionContext';
import RootNavigator from './src/navigation/RootNavigator';
import StartupScreen from './src/screens/StartupScreen';
import { COLORS } from './src/theme';
   


const linking = {
  prefixes: ['authmobileapp://'],
  config: {
    screens: {
      Login: 'login',
      Register: 'register',
      ForgotPassword: 'forgot-password',
      ResetPassword: 'reset-password/:token?',
    },
  },
};

function AppContent() {
  const { isLoading, initializationError, retryInitialization } = useSession();

  if (isLoading || initializationError) {
    return (
      <StartupScreen
        isLoading={isLoading}
        error={initializationError}
        onRetry={retryInitialization}
      />
    );
  }

  return (
    <NavigationContainer
      linking={linking}
      theme={{
        dark: false,
        colors: {
          primary: COLORS.link,
          background: COLORS.background,
          card: COLORS.background,
          text: COLORS.text,
          border: COLORS.border,
          notification: COLORS.highlight,
        },
        fonts: {
          regular: { fontFamily: 'System', fontWeight: '400' },
          medium: { fontFamily: 'System', fontWeight: '500' },
          bold: { fontFamily: 'System', fontWeight: '700' },
          heavy: { fontFamily: 'System', fontWeight: '900' },
        },
      }}
    >
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SessionProvider>
        <AppContent />
      </SessionProvider>
    </SafeAreaProvider>
  );
}
