/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111418',
    background: '#f4f2ef',
    surface: '#ffffff',
    elevated: '#fbfaf8cc',
    muted: '#7a7c80',
    border: '#e4e0da',
    glass: 'rgba(255,255,255,0.72)',
    accent: '#0071e3',
    accentSoft: '#dceeff',
    secondary: '#ff7eb6',
    success: '#34c759',
    warning: '#ffb340',
    danger: '#ff453a',
    shadow: 'rgba(15,23,42,0.12)',
    icon: '#7a7c80',
    tabIconDefault: '#a0a3ab',
    tabIconSelected: '#0071e3',
  },
  dark: {
    text: '#f5f7fb',
    background: '#05070d',
    surface: '#11121a',
    elevated: '#1a1b25cc',
    muted: '#8c8fa3',
    border: '#26283a',
    glass: 'rgba(17,19,27,0.72)',
    accent: '#0a84ff',
    accentSoft: '#1b3658',
    secondary: '#ff9fba',
    success: '#30d158',
    warning: '#ffd60a',
    danger: '#ff453a',
    shadow: 'rgba(0,0,0,0.45)',
    icon: '#8c8fa3',
    tabIconDefault: '#8c8fa3',
    tabIconSelected: '#0a84ff',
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
