import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

type SymbolNames = Exclude<SymbolViewProps['name'], string>;

/** SF Symbol en iOS y Material Symbol en Android/web. */
export type IconSpec = {
  ios: NonNullable<SymbolNames['ios']>;
  android: NonNullable<SymbolNames['android']>;
};

type IconProps = {
  icon: IconSpec;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export function Icon({ icon, size = 24, color, style }: IconProps) {
  return (
    <SymbolView
      name={{ ios: icon.ios, android: icon.android, web: icon.android }}
      size={size}
      tintColor={color}
      style={style}
    />
  );
}
