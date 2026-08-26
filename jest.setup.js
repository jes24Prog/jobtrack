jest.mock('react-native-reanimated', () => {
  const View = require('react-native').View;
  const Reanimated = {
    __esModule: true,
    default: {
      createAnimatedComponent: (component) => component,
      call: () => {},
    },
    useSharedValue: (initialValue) => ({ value: initialValue }),
    useAnimatedStyle: () => ({}),
    useDerivedValue: (fn) => ({ value: typeof fn === 'function' ? fn() : fn }),
    useAnimatedGestureHandler: () => ({}),
    useAnimatedRef: () => ({ current: null }),
    useAnimatedProps: () => ({}),
    useAnimatedScrollHandler: () => ({}),
    withTiming: (value) => value,
    withSpring: (value) => value,
    withDecay: (value) => value,
    withRepeat: (value) => value,
    withSequence: (...values) => values[values.length - 1],
    withDelay: (_delay, value) => value,
    cancelAnimation: () => {},
    interpolate: (value) => value,
    Extrapolate: { CLAMP: 'clamp', EXTEND: 'extend', IDENTITY: 'identity' },
    Easing: {
      linear: (t) => t,
      ease: (t) => t,
      in: (t) => t,
      out: (t) => t,
      inOut: (t) => t,
      bounce: (t) => t,
      poly: () => (t) => t,
      bezier: () => (t) => t,
    },
    FadeIn: { duration: function () { return this; }, delay: function () { return this; } },
    FadeOut: { duration: function () { return this; }, delay: function () { return this; } },
    SlideInRight: { duration: function () { return this; }, delay: function () { return this; } },
    SlideInLeft: { duration: function () { return this; }, delay: function () { return this; } },
    SlideInUp: { duration: function () { return this; }, delay: function () { return this; } },
    SlideInDown: { duration: function () { return this; }, delay: function () { return this; } },
    SlideOutRight: { duration: function () { return this; }, delay: function () { return this; } },
    SlideOutLeft: { duration: function () { return this; }, delay: function () { return this; } },
    SlideOutUp: { duration: function () { return this; }, delay: function () { return this; } },
    SlideOutDown: { duration: function () { return this; }, delay: function () { return this; } },
    Layout: { duration: function () { return this; }, delay: function () { return this; }, springify: function () { return this; }, damping: function () { return this; } },
    ZoomIn: { duration: function () { return this; }, delay: function () { return this; } },
    ZoomOut: { duration: function () { return this; }, delay: function () { return this; } },
    FlipInXUp: { duration: function () { return this; }, delay: function () { return this; } },
    FlipInYLeft: { duration: function () { return this; }, delay: function () { return this; } },
    LightSpeedInRight: { duration: function () { return this; }, delay: function () { return this; } },
    LightSpeedInLeft: { duration: function () { return this; }, delay: function () { return this; } },
    rollInRight: { duration: function () { return this; }, delay: function () { return this; } },
    rollInLeft: { duration: function () { return this; }, delay: function () { return this; } },
    runOnJS: (fn) => fn,
    runOnUI: (fn) => fn,
    measure: () => ({ x: 0, y: 0, width: 0, height: 0, pageX: 0, pageY: 0 }),
    scrollTo: () => {},
    useReducedMotion: () => false,
  };
  return Reanimated;
});

jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    default: {
      GestureHandlerRootView: View,
      PanGestureHandler: View,
      PinchGestureHandler: View,
      RotationGestureHandler: View,
      FlingGestureHandler: View,
      ForceTouchGestureHandler: View,
      LongPressGestureHandler: View,
      NativeViewGestureHandler: View,
      TapGestureHandler: View,
      State: {},
    },
    GestureHandlerRootView: View,
    PanGestureHandler: View,
    PinchGestureHandler: View,
    RotationGestureHandler: View,
    FlingGestureHandler: View,
    ForceTouchGestureHandler: View,
    LongPressGestureHandler: View,
    NativeViewGestureHandler: View,
    TapGestureHandler: View,
    TouchableOpacity: View,
    TouchableHighlight: View,
    TouchableWithoutFeedback: View,
    TouchableNativeFeedback: View,
    Swipeable: View,
    DrawerLayout: View,
    State: {},
    gestureHandlerRootHOC: (component) => component,
    Gesture: {
      Pan: () => ({ enabled: () => ({ onBegin: () => ({ onFinalize: () => ({}) }) }) }),
      Tap: () => ({ enabled: () => ({}) }),
      LongPress: () => ({ enabled: () => ({}) }),
      Pinch: () => ({ enabled: () => ({}) }),
      Rotation: () => ({ enabled: () => ({}) }),
      Fling: () => ({ enabled: () => ({}) }),
    },
  };
});

jest.mock('react-native-screens', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    default: {
      enableScreens: () => {},
      ScreenContainer: View,
      NativeScreen: View,
      NativeScreenNavigationContainer: View,
      ScreenStack: View,
      ScreenStackHeaderConfig: View,
    },
    Screen: View,
    ScreenContainer: View,
    NativeScreen: View,
    NativeScreenNavigationContainer: View,
    ScreenStack: View,
    ScreenStackHeaderConfig: View,
    enableScreens: () => {},
  };
});

jest.mock('@notifee/react-native', () => {
  return {
    __esModule: true,
    default: {
      createChannel: jest.fn().mockResolvedValue('test-channel'),
      deleteChannel: jest.fn().mockResolvedValue(undefined),
      createTriggerNotification: jest.fn().mockResolvedValue('test-notification-id'),
      cancelTriggerNotification: jest.fn().mockResolvedValue(undefined),
      cancelAllNotifications: jest.fn().mockResolvedValue(undefined),
      displayNotification: jest.fn().mockResolvedValue('test-notification-id'),
      cancelNotification: jest.fn().mockResolvedValue(undefined),
      getNotificationSettings: jest.fn().mockResolvedValue({
        authorizationStatus: 1,
        android: { sound: true, badge: true, badgeCount: 0, postNotifications: true },
      }),
      requestPermission: jest.fn().mockResolvedValue({ authorizationStatus: 1 }),
      openNotificationSettings: jest.fn().mockResolvedValue(undefined),
      getChannels: jest.fn().mockResolvedValue([]),
      onNotificationEvent: jest.fn(() => () => {}),
    },
    AndroidImportance: { DEFAULT: 3, HIGH: 4, LOW: 2, MIN: 1, MAX: 5, NONE: 0 },
    AndroidVisibility: { PUBLIC: 0, PRIVATE: 1, SECRET: 2 },
    AndroidBadgeIconType: { NONE: 0, SMALL: 1, LARGE: 2 },
    AndroidStyle: { BIGPICTURE: 1, BIGTEXT: 2, INBOX: 3, MESSAGING: 4 },
    TriggerType: { TIMESTAMP: 0, INTERVAL: 1, DATE: 2 },
    RepeatFrequency: { NONE: 0, HOURLY: 1, DAILY: 2, WEEKLY: 3 },
    EventType: { DELIVERED: 0, PRESS: 1, LONG_PRESS: 2, DISMISSED: 3 },
    AuthorizationStatus: { DENIED: 0, AUTHORIZED: 1, PROVISIONAL: 2, NOT_DETERMINED: -1 },
  };
});

jest.mock('react-native-sqlite-storage', () => {
  const mockDB = {
    executeSql: jest.fn().mockResolvedValue([{ rows: { length: 0, item: () => null, raw: () => [] } }]),
    transaction: jest.fn((callback) => {
      const tx = {
        executeSql: jest.fn().mockResolvedValue([{ rows: { length: 0, item: () => null, raw: () => [] } }]),
      };
      return Promise.resolve(callback(tx));
    }),
    close: jest.fn().mockResolvedValue(undefined),
  };
  return {
    __esModule: true,
    default: {
      enablePromise: jest.fn(),
      openDatabase: jest.fn().mockResolvedValue(mockDB),
    },
    enablePromise: jest.fn(),
    openDatabase: jest.fn().mockResolvedValue(mockDB),
  };
});

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: (props) => React.createElement(Text, { ...props, testID: `icon-${props.name}` }),
  };
});

jest.mock('react-native-vector-icons/MaterialIcons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: (props) => React.createElement(Text, { ...props, testID: `icon-${props.name}` }),
  };
});

jest.mock('react-native-vector-icons/Ionicons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: (props) => React.createElement(Text, { ...props, testID: `icon-${props.name}` }),
  };
});

jest.mock('react-native-vector-icons/Feather', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: (props) => React.createElement(Text, { ...props, testID: `icon-${props.name}` }),
  };
});

jest.mock('react-native-vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  const createIconComponent = (name) => (props) =>
    React.createElement(Text, { ...props, testID: `icon-${props.name || name}` });
  return {
    default: {
      MaterialCommunityIcons: createIconComponent('MaterialCommunityIcons'),
      MaterialIcons: createIconComponent('MaterialIcons'),
      Ionicons: createIconComponent('Ionicons'),
      Feather: createIconComponent('Feather'),
      FontAwesome: createIconComponent('FontAwesome'),
      FontAwesome5: createIconComponent('FontAwesome5'),
      Entypo: createIconComponent('Entypo'),
      EvilIcons: createIconComponent('EvilIcons'),
      Octicons: createIconComponent('Octicons'),
      SimpleLineIcons: createIconComponent('SimpleLineIcons'),
      Zocial: createIconComponent('Zocial'),
    },
  };
});

jest.mock('@react-native-community/datetimepicker', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    default: (props) => {
      const React = require('react');
      return React.createElement(View, { ...props, testID: 'datetimepicker' });
    },
    MODE: { date: 'date', time: 'time', datetime: 'datetime' },
    display: { default: 'default', spinner: 'spinner', calendar: 'calendar', clock: 'clock' },
  };
});

jest.mock('@react-navigation/native', () => {
  return {
    __esModule: true,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      dispatch: jest.fn(),
      setOptions: jest.fn(),
      setParams: jest.fn(),
      addListener: jest.fn(() => jest.fn()),
      removeListener: jest.fn(),
      canGoBack: jest.fn().mockReturnValue(true),
      isFocused: jest.fn().mockReturnValue(true),
      getParent: jest.fn(),
      getState: jest.fn(),
    }),
    useRoute: () => ({
      params: {},
      name: 'TestScreen',
      key: 'test-key',
      path: undefined,
    }),
    useFocusEffect: jest.fn((callback) => {
      const React = require('react');
      React.useEffect(() => {
        const unsubscribe = callback();
        return unsubscribe;
      }, []);
    }),
    useIsFocused: jest.fn().mockReturnValue(true),
    useNavigationState: jest.fn().mockReturnValue(0),
    CommonActions: {
      navigate: jest.fn(),
      goBack: jest.fn(),
      reset: jest.fn(),
      setParams: jest.fn(),
    },
    StackActions: {
      push: jest.fn(),
      pop: jest.fn(),
      popToTop: jest.fn(),
      replace: jest.fn(),
    },
    TabActions: {
      jumpTo: jest.fn(),
    },
    NavigationContainer: ({ children }) => children,
    useLinkTo: jest.fn().mockReturnValue(jest.fn()),
    useLinkProps: jest.fn().mockReturnValue({ onPress: jest.fn() }),
  };
});

jest.mock('@react-navigation/native-stack', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    createNativeStackNavigator: () => ({
      Navigator: ({ children }) => children,
      Screen: ({ children }) => children,
    }),
  };
});

jest.mock('@react-navigation/bottom-tabs', () => {
  return {
    __esModule: true,
    createBottomTabNavigator: () => ({
      Navigator: ({ children }) => children,
      Screen: ({ children }) => children,
    }),
  };
});

jest.mock('@react-navigation/drawer', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    createDrawerNavigator: () => ({
      Navigator: ({ children }) => children,
      Screen: ({ children }) => children,
    }),
    DrawerContentScrollView: ({ children }) => children,
    DrawerItem: View,
    useDrawerStatus: jest.fn().mockReturnValue('closed'),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    __esModule: true,
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 0, height: 0 }),
    SafeAreaInsetsContext: {
      Consumer: ({ children }) => children({ top: 0, right: 0, bottom: 0, left: 0 }),
    },
    initialWindowMetrics: { insets: { top: 0, left: 0, right: 0, bottom: 0 }, frame: { x: 0, y: 0, width: 0, height: 0 } },
  };
});

jest.mock('uuid', () => ({
  v4: jest.fn(() => '00000000-0000-4000-8000-000000000000'),
}));

const { configureInternal } = require('@testing-library/react-native/build/config');
configureInternal({
  hostComponentNames: {
    text: 'Text',
    textInput: 'TextInput',
    image: 'Image',
    switch: 'Switch',
    scrollView: 'ScrollView',
    modal: 'Modal',
  },
});
