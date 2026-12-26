// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  xmark: 'close',
  'banknote.fill': 'savings',
  'theatermasks.fill': 'theaters',
  'person.3.fill': 'groups',
  'briefcase.fill': 'work',
  'book.fill': 'menu-book',
  'figure.walk': 'directions-walk',
  'bolt.fill': 'flash-on',
  'bag.fill': 'shopping-bag',
  'building.2.fill': 'location-city',
  'creditcard.fill': 'credit-card',
  'tag.fill': 'local-offer',
  'bus.fill': 'directions-bus',
  'figure.pool.swim': 'pool',
  'fork.knife': 'restaurant',
  'heart.fill': 'favorite',
  checkmark: 'check',
  'graduationcap.fill': 'school',
  'graduationcap.circle': 'school',
  'building.2.crop.circle': 'apartment',
  'tree.circle': 'park',
  'tram.circle': 'tram',
  magnifyingglass: 'search',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export type IconSymbolProps = {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
};

export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} accessible={false} importantForAccessibility="no" />;
}
