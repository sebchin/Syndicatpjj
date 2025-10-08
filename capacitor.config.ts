import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.pjj',
  appName: 'PJJ Legal Database',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      backgroundColor: '#ffffff',
    },
    PushNotifications: {
      // Additional Push Notification configurations can go here
    },
    StatusBar: {
      // Additional Status Bar configurations can go here
    },
  },
};

export default config;