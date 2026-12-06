import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nst.mathslab',
  appName: 'NST Maths Lab',
  webDir: 'dist',
  backgroundColor: '#FBF9F5',
  android: {
    backgroundColor: '#FBF9F5',
    allowMixedContent: false,
  },
};

export default config;
