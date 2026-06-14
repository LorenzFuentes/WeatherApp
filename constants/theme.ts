/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */
export const apiKey = '19ef22699a0d47a390641029261206';
import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';


export const weatherImages: {[key: string]: any} = {
  'Partly cloudy': require('../assets/images/icon_partly_cloudy.png'),
  'Sunny': require('../assets/images/icon_sunny.png'),
  'Clear': require('../assets/images/icon_sunny.png'),
  'Overcast': require('../assets/images/icon_cloudy_overcast.png'),
  'Cloudy': require('../assets/images/icon_cloudy_overcast.png'),
  'Light rain': require('../assets/images/icon_rain.png'),
  'Moderate rain': require('../assets/images/icon_rain.png'),
  'Patchy rain possible': require('../assets/images/icon_rain.png'),
  'Moderate rain at times': require('../assets/images/icon_rain.png'),
  'Heavy rain': require('../assets/images/icon_heavy_rain.png'),
  'Heavy rain at times': require('../assets/images/icon_heavy_rain.png'),
  'Moderate or heavy freezing rain': require('../assets/images/icon_heavy_rain.png'),
  'Moderate or heavy rain shower': require('../assets/images/icon_heavy_rain.png'),
  'Moderate or heavy rain with thunder': require('../assets/images/icon_heavy_rain.png'),
  'Blizzard': require('../assets/images/icon_snowy.png'),
  'Windy': require('../assets/images/icon_windy.png'),
  'Fog': require('../assets/images/icon_foggy.png'),
  'Mist': require('../assets/images/icon_foggy.png'),
  'other': require('../assets/images/icon_cloudy_overcast.png'),
};


















export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
