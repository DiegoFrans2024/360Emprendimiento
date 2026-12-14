import { Image } from 'expo-image';
import type { ImageStyle } from 'expo-image';
import type { StyleProp } from 'react-native';

/** Avatar circular dla asesora 360. */
export function AdvisorAvatar({ size, style }: { size: number; style?: StyleProp<ImageStyle> }) {
  return (
    <Image
      source={require('@/assets/images/asesora.png')}
      contentFit="cover"
      accessibilityLabel="Asesora 360"
      style={[{ width: size, height: size, borderRadius: size / 2 }, style]}
    />
  );
}
