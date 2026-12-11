import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { AnimatedPressable as Pressable } from "../components/AnimatedPressable";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { colors as c } from "../theme";
import { language, translations } from "../i18n";
import { usePhase } from "./StartScreen";

const logo = require("../../assets/mydoc/logo.png");
const stethoscope = require("../../assets/mydoc/phonendoscop.png");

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
function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)]
    .filter(Boolean)
    .join(" ");
}
export default function LoginScreen() {
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const [phone, setPhone] = useState("");
  const compact = height < 700;
  const t = translations[language];
  const logoTop = Math.max(compact ? 24 : 44, inset.top + 12) - inset.top;
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 250,
        }}
      >
        <Sea width={width} />
      </View>
      <Image
        source={stethoscope}
        resizeMode="contain"
        style={{
          position: "absolute",
          right: -35,
          bottom: 0,
          width: 245,
          height: 220,
          transform: [{ rotate: "-15deg" }],
        }}
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ minHeight: Math.max(height - inset.top, 470) }}
        style={{ marginTop: inset.top }}
      >
        <View style={{ paddingHorizontal: 14, paddingTop: logoTop }}>
          <View
            style={{
              height: compact ? 80 : 100,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={logo}
              resizeMode="contain"
              style={{ width: 306, height: (compact ? 80 : 100) * 1.8 }}
            />
          </View>
          <View style={{ height: 50 }} />
          <Text style={s.title}>{t.loginTitle}</Text>
          <View style={{ height: 12 }} />
          <Text style={s.subtitle}>{t.loginDescription}</Text>
          <View style={{ height: 32 }} />
          <View style={s.inputBox}>
            <Text style={s.input}>+7 </Text>
            <TextInput
              value={phone}
              onChangeText={(v) => setPhone(formatPhone(v))}
              keyboardType="phone-pad"
              placeholder="7XX XXX XX XX"
              placeholderTextColor={c.hint}
              style={[s.input, { flex: 1, padding: 0 }]}
              accessibilityLabel={t.loginDescription.replace("\n", " ")}
            />
          </View>
          <View style={{ height: 24 }} />
          <Pressable style={s.button} onPress={() => {}}>
            <Text style={s.buttonText}>{t.next}</Text>
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.back}
          onPress={() => router.back()}
          style={s.back}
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
const s = StyleSheet.create({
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
  buttonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    letterSpacing: -0.32,
    color: c.buttonText,
  },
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
