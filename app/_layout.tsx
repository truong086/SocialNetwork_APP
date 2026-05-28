import { AuthProvider } from '@/src/context/AuthContext';
import * as Sentry from '@sentry/react-native';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import './globals.css';

Sentry.init({
  dsn: 'https://e6301b511f9e177714c55192a7265639@o4510493689708544.ingest.us.sentry.io/4510493691084800',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {
    const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "QuickSand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "QuickSand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "QuickSand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "QuickSand-Light": require('../assets/fonts/Quicksand-Light.ttf'),

  })

  useEffect(() => {
    if(error) throw error
    if(fontsLoaded) SplashScreen.hideAsync()
  }, [fontsLoaded, error])
  // const isAuthenticatied = false;
  // if(!isAuthenticatied) return null
  return (
    // <AuthProvider>
    //   <RootNavigator />
    // </AuthProvider>
    // <GestureHandlerRootView style={{ flex: 1 }}>
    //   <SafeAreaProvider>
    //      <AuthProvider>
    //         <Stack screenOptions={{headerShown: false}} />
            
    //       </AuthProvider>
    //   </SafeAreaProvider>
     
    // </GestureHandlerRootView>

    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
            <Stack screenOptions={{headerShown: false}} />
            
          </AuthProvider>
     
    </GestureHandlerRootView>
    
    
  );
});