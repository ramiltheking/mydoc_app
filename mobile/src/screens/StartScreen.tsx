import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { AnimatedPressable as Pressable } from "../components/AnimatedPressable";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { colors as c } from "../theme";
import { language, translations } from "../i18n";

const logo = require("../../assets/mydoc/logo.png");
const doctor = require("../../assets/mydoc/start-screen-doctor.png");

function Icon({
  kind,
  color = c.textPink,
  size = 23,
}: {
  kind: "arrow" | "card" | "bell";
  color?: string;
  size?: number;
}) {
  const paths = {
    arrow:
      "M11.111 15.8333L16.6666 9.99999L11.111 4.16666M16.6666 9.99999L3.33325 9.99999",
    card: "M11.7 21.6H5.7C4.37 21.6 3.3 20.52 3.3 19.2V4.8C3.3 3.47 4.37 2.4 5.7 2.4H16.5C17.82 2.4 18.9 3.47 18.9 4.8V9.6M7.5 7.2H14.7M7.5 10.8H14.7M14.7 15.55V18.5C14.7 19.95 16.25 21.28 17.7 21.28C19.16 21.28 20.7 19.95 20.7 18.5V14.78C20.7 12.7 17.7 12.7 17.7 14.78V18.34M7.5 14.4H11.1",
    bell: "M18.8 13V12.8C18.8 9.1 15.8 6.2 12 6.2S5.3 9.1 5.3 12.8V14.8C5.3 16.4 4.6 17.6 4.1 18.1C3.8 18.6 4 19 4.5 19H19.5C20 19 20.2 18.6 19.9 18.1C19.4 17.4 18.8 16.3 18.8 14.8V13M9.9 5.5V4.1a2.1 2.1 0 0 1 4.2 0v1.4M8.8 19c0 4 6.4 4 6.4 0",
  };
  return (
    <Svg
      width={size}
      height={size}
      viewBox={kind === "arrow" ? "0 0 20 20" : "0 0 24 24"}
    >
      <Path
        d={paths[kind]}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export { Icon };

function usePhase(period: number) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    let id: number;
    let start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      setPhase(((time - start) % period) / period);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [period]);
  return phase;
}
export { usePhase };

export default function StartScreen() {
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const landscape = width > height;
  const viewHeight = landscape ? Math.max(800, height) : height;
  const compact = viewHeight < 700;
  const p = (1 - Math.cos(usePhase(10000) * Math.PI * 2)) / 2;
  const t = translations[language];
  const headerTop = Math.max(compact ? 34 : 64, inset.top + 12);
  const logoHeight = compact ? 40 : 50;
  const headerHeight =
    headerTop +
    logoHeight +
    (compact ? 18 : 36) +
    72 +
    14 +
    40 +
    (compact ? 35 : 58);
  const headerPath = `M 0 0 L ${width} 0 L ${width} ${headerHeight - 96} C ${width * 0.82} ${headerHeight - 88 + p * 12}, ${width * 0.75} ${headerHeight - 68 - Math.sin(p * Math.PI) * 18}, ${width * 0.52} ${headerHeight - 30} C ${width * 0.36} ${headerHeight - 2 - p * 12}, ${width * 0.22} ${headerHeight + 8 + Math.sin(p * Math.PI) * 18}, 0 ${headerHeight - 35} Z`;
  return (
    <ScrollView
      scrollEnabled={landscape}
      contentContainerStyle={{ height: viewHeight }}
      style={{ backgroundColor: c.background }}
    >
      <View style={{ flex: 1, overflow: "hidden" }}>
        <View style={{ height: headerHeight }}>
          <Svg
            width={width}
            height={headerHeight}
            style={StyleSheet.absoluteFill}
          >
            <Path d={headerPath} fill={c.backgroundWhite} />
          </Svg>
          <View style={{ paddingHorizontal: 28, paddingTop: headerTop }}>
            <View
              style={{
                height: logoHeight,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                source={logo}
                resizeMode="contain"
                style={{ width: 306, height: logoHeight * 1.8, marginTop: 32, marginBottom: 16 }}
              />
            </View>
            <View style={{ height: compact ? 18 : 36 }} />
            <Text style={s.heading}>
              {t.greeting}
              <Text style={s.mydoc}>MyDoc</Text>
            </Text>
            <View style={{ height: 14 }} />
            <Text style={s.description}>{t.description}</Text>
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <View
            style={{
              position: "absolute",
              width: 430,
              height: 430,
              borderRadius: 215,
              backgroundColor: c.waveFar,
              right: -185 + p * 28,
              top: -55,
            }}
          />
          <View
            style={{
              position: "absolute",
              width: 390,
              height: 390,
              borderRadius: 195,
              backgroundColor: c.waveNear,
              right: -205 - p * 7,
              top: -19,
            }}
          />
          <View
            style={{
              position: "absolute",
              right: -55,
              top: -50,
              width: 370,
              height: 435,
            }}
          >
            <Image
              source={doctor}
              resizeMode="contain"
              style={{ width: 370, height: 435 }}
            />
          </View>
          <View
            style={{
              position: "absolute",
              left: 14,
              top: compact ? 5 : 35,
              gap: 8,
            }}
          >
            {(
              [
                ["arrow", t.appointment],
                ["card", t.medicalCard],
                ["bell", t.reminders],
              ] as const
            ).map(([kind, label]) => (
              <View key={kind} style={s.benefit}>
                <Icon kind={kind} />
                <Text style={s.benefitText}>{label}</Text>
              </View>
            ))}
          </View>
        </View>
        <View
          style={{ paddingHorizontal: 14, paddingTop: 12, paddingBottom: 40 }}
        >
          <Pressable onPress={() => router.push("/login")} style={s.button}>
            <Text style={s.buttonText}>{t.signIn}</Text>
            <Icon kind="arrow" color={c.buttonText} size={20} />
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  heading: {
    fontFamily: "Inter_700Bold",
    color: c.textBlack,
    fontSize: 30,
    lineHeight: 32,
    letterSpacing: -0.63,
  },
  mydoc: {
    fontFamily: "Inter_800ExtraBold",
    fontSize: 36,
    color: c.textPink,
    letterSpacing: -0.756,
  },
  description: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.08,
    color: c.textGray,
  },
  benefit: {
    width: 150,
    padding: 16,
    borderRadius: 16,
    backgroundColor: c.benefit,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  benefitText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: -0.24,
    color: c.textBlue,
    flex: 1,
  },
  button: {
    height: 58,
    backgroundColor: c.button,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  buttonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    letterSpacing: -0.32,
    color: c.buttonText,
  },
});
