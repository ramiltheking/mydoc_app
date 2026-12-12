import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors as c } from "../theme";
import { usePhase } from "./StartScreen";

function Sea({ height, mirrored = false, opacity = 1 }: { height: number; mirrored?: boolean; opacity?: number }) {
  const { width } = useWindowDimensions();
  const phase = usePhase(9000);
  const wave = (base: number, amplitude: number, offset: number, direction: number) => {
    let path = "";
    for (let index = 0; index <= 100; index++) {
      const x = index / 100;
      const y = height * (base + amplitude * Math.sin(x * Math.PI * 2 + offset + direction * phase * Math.PI * 2));
      path += `${index === 0 ? "M" : "L"} ${x * width} ${y} `;
    }
    return `${path} L ${width} ${height} L 0 ${height} Z`;
  };
  const prefix = mirrored ? "loaderTop" : "loaderBottom";
  return <View pointerEvents="none" style={[styles.sea, { height, opacity }, mirrored && styles.mirrored]}><Svg width={width} height={height}><Defs>{[[c.seaFar, c.seaPale], [c.seaMiddle, c.seaMiddleEnd], [c.seaMiddleEnd, c.seaFront]].map(([start, end], index) => <LinearGradient key={index} id={`${prefix}${index}`} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={start} /><Stop offset="1" stopColor={end} /></LinearGradient>)}</Defs><Path d={wave(0.25, 0.075, 0, 1)} fill={`url(#${prefix}0)`} /><Path d={wave(0.45, 0.065, 1.4, -1)} fill={`url(#${prefix}1)`} /><Path d={wave(0.67, 0.065, 2.4, 1)} fill={`url(#${prefix}2)`} /></Svg></View>;
}

export default function LoaderScreen() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const topHeight = height * 0.15 + insets.top;
  return <View style={styles.screen}>
    <View style={[styles.topSea, { height: topHeight }]}><Sea height={topHeight} mirrored opacity={0.42} /></View>
    <View style={styles.logoWrap}><Image source={require("../../assets/mydoc/logo.png")} style={styles.logo} resizeMode="contain" /></View>
    <View style={styles.bottomSea}><Sea height={height * 0.35} /></View>
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FDF7FC" },
  topSea: { position: "absolute", top: 0, left: 0, right: 0, overflow: "hidden" },
  bottomSea: { position: "absolute", bottom: 0, left: 0, right: 0 },
  sea: { position: "absolute", bottom: 0, left: 0, right: 0 },
  mirrored: { transform: [{ scaleY: -1 }] },
  logoWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  logo: { width: 180, height: 90 },
});
