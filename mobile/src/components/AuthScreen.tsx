import type { ReactNode } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { colors as c } from "../theme";
import { usePhase } from "../screens/StartScreen";
import { AnimatedPressable as Pressable } from "./AnimatedPressable";

const logo = require("../../assets/mydoc/logo.png");
function Sea({ width }: { width: number }) {
  const phase = usePhase(9000);
  const height = 250;
  const wave = (
    base: number,
    amplitude: number,
    offset: number,
    direction: number,
  ) => {
    let path = "";
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      const y =
        height *
        (base +
          amplitude *
            Math.sin(
              x * Math.PI * 2 + offset + direction * phase * Math.PI * 2,
            ));
      path += `${i === 0 ? "M" : "L"} ${x * width} ${y} `;
    }
    return `${path} L ${width} ${height} L 0 ${height} Z`;
  };
  return (
    <Svg width={width} height={height}>
      <Defs>
        {[
          [c.seaFar, c.seaPale],
          [c.seaMiddle, c.seaMiddleEnd],
          [c.seaMiddleEnd, c.seaFront],
        ].map(([a, b], i) => (
          <LinearGradient key={i} id={`sea${i}`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={a} />
            <Stop offset="1" stopColor={b} />
          </LinearGradient>
        ))}
      </Defs>
      <Path d={wave(0.25, 0.075, 0, 1)} fill="url(#sea0)" />
      <Path d={wave(0.45, 0.065, 1.4, -1)} fill="url(#sea1)" />
      <Path d={wave(0.67, 0.065, 2.4, 1)} fill="url(#sea2)" />
    </Svg>
  );
}
export function AuthScreen({
  children,
  waveImage,
}: {
  children: ReactNode;
  waveImage?: number;
}) {
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const compact = height < 700;
  const logoTop = Math.max(compact ? 24 : 44, inset.top + 12) - inset.top;
  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.sea}>
        <Sea width={width} />
      </View>
      {waveImage && (
        <Image
          source={waveImage}
          resizeMode="contain"
          style={styles.waveImage}
        />
      )}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ minHeight: Math.max(height - inset.top, 470) }}
        style={{ marginTop: inset.top }}
      >
        <View style={{ paddingHorizontal: 14, paddingTop: logoTop }}>
          <View style={[styles.logoBox, { height: compact ? 80 : 100 }]}>
            <Image
              source={logo}
              resizeMode="contain"
              style={{ width: 306, height: (compact ? 40 : 50) * 1.8, marginTop: 16 }}
            />
          </View>
          <View style={{ height: 50 }} />
          {children}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => router.back()}
          style={styles.back}
        >
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path
              d="M15 17L10 12L15 7"
              stroke="#272A38"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </Svg>
        </Pressable>
      </ScrollView>
    </View>
  );
}
export const authStyles = StyleSheet.create({
  title: {
    textAlign: "center",
    fontFamily: "Inter_800ExtraBold",
    fontSize: 32,
    lineHeight: 35.2,
    letterSpacing: -0.64,
    color: c.heading,
  },
  subtitle: {
    textAlign: "center",
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 20.8,
    color: c.description,
  },
  inputBox: {
    height: 56,
    backgroundColor: c.input,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: c.border,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  input: { fontFamily: "Inter_500Medium", fontSize: 16, color: c.inputText },
  button: {
    height: 58,
    borderRadius: 18,
    backgroundColor: c.button,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    letterSpacing: -0.32,
    color: c.buttonText,
  },
});
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: c.background },
  sea: { position: "absolute", bottom: 0, left: 0, right: 0, height: 250 },
  waveImage: {
    position: "absolute",
    right: -35,
    bottom: 0,
    width: 245,
    height: 220,
    transform: [{ rotate: "-10deg" }],
  },
  logoBox: { alignItems: "center", justifyContent: "center" },
  back: {
    position: "absolute",
    left: 14,
    top: 16,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: c.back,
    alignItems: "center",
    justifyContent: "center",
  },
});
