/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const brandPrimary = '#D9686B';
const brandPrimaryDark = '#B44E55';
const brandSecondary = '#FFB3BC';
const brandBackground = '#FFF4F2';
const brandCard = '#FFFFFF';
const brandText = '#4A1F26';
const brandMuted = '#B0727A';
const brandBorder = '#F6C8CF';
const brandShadow = 'rgba(74, 31, 38, 0.15)';

const tintColorLight = brandPrimary;
const tintColorDark = brandSecondary;

export const Colors = {
  light: {
    text: brandText,
    background: brandBackground,
    tint: tintColorLight,
    icon: brandText,
    tabIconDefault: brandMuted,
    tabIconSelected: tintColorLight,
    card: brandCard,
    muted: brandMuted,
    border: brandBorder,
    shadow: brandShadow,
  },
  dark: {
    text: '#FCEDEF',
    background: '#2A0F17',
    tint: tintColorDark,
    icon: '#FBD0D6',
    tabIconDefault: '#B0727A',
    tabIconSelected: tintColorDark,
    card: '#3A1B23',
    muted: '#D79AA2',
    border: '#4A2228',
    shadow: 'rgba(0, 0, 0, 0.4)',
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
