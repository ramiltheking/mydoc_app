import React, { useState } from 'react';
import { Animated, Pressable, type PressableProps } from 'react-native';

const AnimatedButton = Animated.createAnimatedComponent(Pressable);

export function AnimatedPressable({ onPressIn, onPressOut, style, ...props }: Omit<PressableProps, 'style'> & { style?: Exclude<PressableProps['style'], Function> }) {
  const [progress] = useState(() => new Animated.Value(0));
  const animate = (toValue: number) => {
    Animated.timing(progress, { toValue, duration: toValue ? 110 : 160, useNativeDriver: true }).start();
  };

  return <AnimatedButton {...props}
    onPressIn={(event) => { animate(1); onPressIn?.(event); }}
    onPressOut={(event) => { animate(0); onPressOut?.(event); }}
    style={[style, {
      opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.92] }),
      transform: [{ scale: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.98] }) }],
    }]}
  />;
}
