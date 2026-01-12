import React, { memo } from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export const IconBtn = memo(
  ({ name, size = 24, color = '#fff', style, onPress }: any) => (
    <TouchableOpacity onPress={onPress} style={[style, styles.center]}>
      <Ionicons name={name} size={size} color={color} />
    </TouchableOpacity>
  ),
);

export const CircleButton = memo(
  ({
    iconName,
    size = 20,
    onPress,
    active,
  }: {
    iconName: string;
    size?: number;
    onPress?: () => void;
    active?: boolean;
  }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.circleButton, active && styles.circleButtonActive]}>
        <Ionicons
          name={iconName}
          size={size}
          color={active ? '#000' : '#fff'}
        />
      </View>
    </TouchableOpacity>
  ),
);

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(100,100,100,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleButtonActive: {
    backgroundColor: '#fff',
  },
});
