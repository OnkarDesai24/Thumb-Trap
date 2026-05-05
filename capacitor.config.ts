import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.thumbtrap.app',
  appName: 'Thumb Trap',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
