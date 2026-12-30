// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // The library's Swipeable opens while you scroll. See "Lists" in docs/workflow/code-rules.md
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-native-gesture-handler',
              importNames: ['Swipeable'],
              message: 'Use SwipeToDelete from @/components/swipe-to-delete.',
            },
          ],
          patterns: [
            {
              group: ['react-native-gesture-handler/*Swipeable*'],
              message: 'Use SwipeToDelete from @/components/swipe-to-delete.',
            },
          ],
        },
      ],
    },
  },
  {
    ignores: ['dist/*'],
  },
]);
