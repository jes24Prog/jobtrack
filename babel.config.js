module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@database': './src/database',
          '@repositories': './src/repositories',
          '@services': './src/services',
          '@hooks': './src/hooks',
          '@store': './src/store',
          '@utils': './src/utils',
          '@theme': './src/theme',
          '@types': './src/types',
          '@constants': './src/constants',
          '@assets': './src/assets',
          '@features': './src/features',
          '@domain': './src/domain',
          '@validation': './src/validation',
        },
      },
    ],
  ],
};
