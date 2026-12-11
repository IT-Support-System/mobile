# Auth Mobile App

A JavaScript React Native authentication app for Android, built with Expo and React Navigation. It includes registration, login, logout, password recovery, reset-code/deep-link handling, client-side validation, and AsyncStorage-backed session persistence.

## Project files

```text
App.js
app.json
babel.config.js
package.json
README.md
src/
  auth/
    authService.js
    sessionStorage.js
    SessionContext.js
    validation.js
  components/
    AuthInput.js
    AuthLayout.js
    InlineMessage.js
    PrimaryButton.js
    TextLink.js
  navigation/
    RootNavigator.js
  screens/
    ForgotPasswordScreen.js
    HomeScreen.js
    LoginScreen.js
    RegisterScreen.js
    ResetPasswordScreen.js
    StartupScreen.js
  theme.js
```

All JavaScript/JSX source files are included in this project tree. The five palette values are defined in `src/theme.js` and reused by the screens and shared components.

## Requirements

- Node.js LTS and npm
- Android Studio with the Android SDK and an Android emulator, or a connected Android device

## Install and run on Android

1. Open this project folder in a terminal and install dependencies:

   ```sh
   npm install
   ```

2. Start an Android emulator from Android Studio's Device Manager.
3. For a quick development run, start Expo:

   ```sh
   npx expo start
   ```

   Press `a` in the Expo terminal to open the app in the running Android emulator.
4. To generate and run a native Android project with Android Studio and the SDK configured:

   ```sh
   npx expo run:android
   ```

   To open the generated native project in Android Studio, choose **File > Open** and select this project's `android` folder. Expo generates that folder from `app.json`; it is not needed for the JavaScript source project.

## Reset password deep links

The app registers the `authmobileapp` scheme. A reset link can use this form:

```text
authmobileapp://reset-password/URL_ENCODED_RESET_TOKEN
```

The reset screen also accepts a manually entered code.

## Connect your API

Replace `API_BASE_URL` in `src/auth/authService.js`. Keep request/response changes inside that module so the UI remains independent of the API implementation.

The placeholder API contract is:

- `POST /auth/register`: `{ "email", "password" }` => `{ "token", "user" }`
- `POST /auth/login`: `{ "email", "password" }` => `{ "token", "user" }`
- `POST /auth/forgot-password`: `{ "email" }` => generic success for existing and unknown accounts
- `POST /auth/reset-password`: `{ "token", "password" }` => success response

For failed requests, return a non-2xx status and optionally `{ "message": "..." }`. Use HTTPS in production. Session data is stored with AsyncStorage; replace `src/auth/sessionStorage.js` with a Keychain-backed implementation if your app needs stronger credential storage.

## Placeholder values to replace

- **API base URL:** `https://api.example.com` in `src/auth/authService.js`
- **App name and slug:** `Auth Mobile App` and `auth-mobile-app` in `app.json`
- **Android package identifier:** `com.example.authmobileapp` in `app.json`
- **Deep-link scheme:** `authmobileapp` in `app.json` and `App.js`, if your app uses another scheme
