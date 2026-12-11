import { Image } from 'expo-image';
import type { ImageStyle } from 'expo-image';
import type { StyleProp } from 'react-native';

/** Avatar circular del asesor 360. */
export function AdvisorAvatar({ size, style }: { size: number; style?: StyleProp<ImageStyle> }) {
  return (
    <Image
      source={require('@/assets/images/asesor.png')}
      contentFit="cover"
      accessibilityLabel="Asesor 360"
      style={[{ width: size, height: size, borderRadius: size / 2 }, style]}
    />
  );
}
