// Mock React Native components
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');

  return {
    ...RN,
    Modal: ({ children, visible, ...props }) => {
      if (visible) {
        return children;
      }
      return null;
    },
    Dimensions: {
      get: jest.fn(() => ({
        width: 375,
        height: 667,
      })),
    },
    View: 'View',
    Text: 'Text',
    TouchableOpacity: 'TouchableOpacity',
    StyleSheet: {
      create: jest.fn((styles) => styles),
    },
  };
});

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock __DEV__ global
global.__DEV__ = true;
