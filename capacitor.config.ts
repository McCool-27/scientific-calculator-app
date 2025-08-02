import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.08d8cdcd06fb4475a556036fc3e232ee',
  appName: 'easy-digit-droid',
  webDir: 'dist',
  server: {
    url: 'https://08d8cdcd-06fb-4475-a556-036fc3e232ee.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0
    }
  }
};

export default config;