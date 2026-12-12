import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useEffect, useMemo, useState } from "react";
import Svg, { Defs, LinearGradient, Path, Stop, SvgUri } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { clearSession, getSession, type AuthenticatedUser } from "../services/auth";
import { colors as c } from "../theme";
import { usePhase } from "./StartScreen";

type IconName = "bell" | "location" | "chevronDown" | "chevronRight" | "arrow" | "stethoscope" | "tube" | "services" | "medcard" | "calendar" | "user" | "check" | "home";
const icons: Record<IconName, number> = {
  bell: require("../../assets/icons/notifications.svg"), location: require("../../assets/icons/location.svg"), chevronDown: require("../../assets/icons/chevron-down.svg"), chevronRight: require("../../assets/icons/chevron-right.svg"), arrow: require("../../assets/icons/arrow-right.svg"), stethoscope: require("../../assets/icons/phonendoscope.svg"), tube: require("../../assets/icons/test-tube.svg"), services: require("../../assets/icons/services-blank.svg"), medcard: require("../../assets/icons/medcard.svg"), calendar: require("../../assets/icons/calendar.svg"), user: require("../../assets/icons/user.svg"), check: require("../../assets/icons/check-mark.svg"), home: require("../../assets/icons/home.svg"),
};
function Icon({ name, size = 24 }: { name: IconName; color?: string; size?: number }) {
  const source = Image.resolveAssetSource(icons[name]);
  return source ? <SvgUri uri={source.uri} width={size} height={size} /> : null;
}
function ButtonArrow({ size = 14 }: { size?: number }) {
  return <Svg style={scale.arrowNudge} width={size} height={size} viewBox="0 0 24 24"><Path d="M5 12h14m-6-6 6 6-6 6" stroke="#FEF9F7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg>;
}
function VisitLocation() {
  return <Svg width={18} height={18} viewBox="0 0 16 16"><Path d="M13.0086 6.60867C13.0086 9.9478 7.99991 14.4 7.99991 14.4C7.99991 14.4 2.99121 9.9478 2.99121 6.60867C2.99121 3.84244 5.23368 1.59998 7.99991 1.59998C10.7661 1.59998 13.0086 3.84244 13.0086 6.60867ZM9.60011 6.40008C9.60011 7.28373 8.88377 8.00008 8.00011 8.00008C7.11646 8.00008 6.40011 7.28373 6.40011 6.40008C6.40011 5.51642 7.11646 4.80008 8.00011 4.80008C8.88377 4.80008 9.60011 5.51642 9.60011 6.40008Z" stroke="#F75E9E" strokeWidth={2} fill="none" /></Svg>;
}
function NavIcon({ name, active }: { name: "home" | "calendar" | "medcard" | "user"; active: boolean }) {
  const color = active ? "#DF0161" : "#33333E";
  const paths = { home: "M9 21V14.15c0-.63.54-1.14 1.2-1.14h3.6c.66 0 1.2.51 1.2 1.14V21m-3.7-17.8-7.8 5.28A1.1 1.1 0 0 0 3 9.42v9.87C3 20.23 3.8 21 4.8 21h14.4c1 0 1.8-.77 1.8-1.71V9.42c0-.37-.19-.72-.5-.94l-7.8-5.27a1.2 1.2 0 0 0-1.4 0Z", calendar: "M7.14 7.9h9.64M6.49 2.44v1.64m10.83-1.64v1.64M20.5 7.08v11.48a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V7.08a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z", medcard: "M12.67 23.4h-6.5a2.6 2.6 0 0 1-2.6-2.6V5.2a2.6 2.6 0 0 1 2.6-2.6h11.7a2.6 2.6 0 0 1 2.6 2.6v5.2M8.13 7.8h7.8m-7.8 3.9h7.8m0 5.15v3.19c0 1.58 1.68 3.02 3.26 3.02 1.58 0 3.24-1.45 3.24-3.02v-4.03c0-.84-.48-1.68-1.55-1.68-1.14 0-1.7.85-1.7 1.68v3.86m-11.06-4.27h3.9", user: "M3.38 21.6h17.24c.54 0 .98-.49.98-1.09 0-3.78-3.15-6.84-9.6-6.84s-9.6 3.06-9.6 6.84c0 .6.44 1.09.98 1.09ZM15.6 6a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Z" };
  return <Svg width={24} height={24} viewBox="0 0 24 24"><Path d={paths[name]} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg>;
}

function Waves() {
  const { width } = useWindowDimensions();
  const phase = usePhase(9000);
  const height = 160;
  const wave = (base: number, amplitude: number, offset: number, direction: number) => {
    let path = "";
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      const y = height * (base + amplitude * Math.sin(x * Math.PI * 2 + offset + direction * phase * Math.PI * 2));
      path += `${i === 0 ? "M" : "L"} ${x * width} ${y} `;
    }
    return `${path} L ${width} ${height} L 0 ${height} Z`;
  };
  return <View pointerEvents="none" style={s.waves}><Svg style={scale.waveSvg} width={width} height={height}><Defs>{[[c.seaFar, c.seaPale], [c.seaMiddle, c.seaMiddleEnd], [c.seaMiddleEnd, c.seaFront]].map(([start, end], index) => <LinearGradient key={index} id={`homeSea${index}`} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={start} /><Stop offset="1" stopColor={end} /></LinearGradient>)}</Defs><Path d={wave(0.25, 0.075, 0, 1)} fill="url(#homeSea0)" /><Path d={wave(0.45, 0.065, 1.4, -1)} fill="url(#homeSea1)" /><Path d={wave(0.67, 0.065, 2.4, 1)} fill="url(#homeSea2)" /></Svg></View>;
}

const addresses = ["Абая 44", "Гашека 3", "Хименко 15", "Мира 217"];
const getFirstName = (fio?: unknown) => typeof fio === "string" ? (fio.trim().split(/\s+/)[1] || fio.trim().split(/\s+/)[0] || "") : "";
const greeting = () => { const h = new Date().getHours(); return h < 13 ? "Доброе утро" : h < 17 ? "Добрый день" : h < 21 ? "Добрый вечер" : "Доброй ночи"; };

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [address, setAddress] = useState(addresses[0]);
  const [picker, setPicker] = useState(false);
  useEffect(() => { void getSession().then((session) => setUser(session?.user ?? null)); }, []);
  const name = useMemo(() => getFirstName(user?.fio), [user]);
  const logout = () => Alert.alert("Выйти из аккаунта?", "Данные сессии будут удалены с устройства.", [
    { text: "Отмена", style: "cancel" },
    { text: "Выйти", style: "destructive", onPress: () => { void clearSession().then(() => router.replace("/")); } },
  ]);
  return <View style={[s.safe, { paddingTop: insets.top }]}><ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
    <View style={s.header}><Image source={require("../../assets/mydoc/logo.png")} style={s.logo} resizeMode="contain" /><View style={s.headerActions}><Pressable style={s.roundButton}><Icon name="bell" /><View style={s.dot} /></Pressable><Pressable style={s.roundButton} onPress={logout}><Text style={s.initial}>{name.slice(0, 1).toUpperCase()}</Text></Pressable></View></View>
    <Text style={[s.greeting, scale.greeting]}>{greeting()}{name ? `, ${name}` : ""}</Text>
    <Pressable style={[s.select, scale.select]} onPress={() => setPicker(true)}><Icon name="location" size={18} color="#1A172C" /><Text style={[s.selectText, scale.selectText]}>{address}</Text><Icon name="chevronDown" size={18} color="#1A172C" /></Pressable>
    <View style={[s.appointment, scale.appointment]}><Waves /><View style={[s.appointmentCopy, scale.appointmentCopy]}><Text style={[s.appointmentTitle, scale.appointmentTitle]}>Запишитесь{"\n"}на приём</Text><Text style={[s.appointmentText, scale.appointmentText]}>Выберите врача или услугу —{"\n"}покажем свободное время</Text><Pressable style={[s.pinkButton, scale.pinkButton]}><Text style={[s.pinkButtonText, scale.pinkButtonText]}>Записаться</Text><ButtonArrow /></Pressable></View><Image source={require("../../assets/mydoc/phonendoscop.png-with-plus.png")} style={[s.stethoscope, scale.stethoscope]} resizeMode="contain" /></View>
    <Text style={[s.sectionTitle, scale.sectionTitle]}>Что вас интересует?</Text><View style={[s.grid, scale.grid]}>{[["Врачи", "stethoscope"], ["Анализы", "tube"], ["Услуги", "services"], ["Моя\nмедкарта", "medcard"]].map(([title, icon]) => <Pressable key={title} style={[s.gridItem, scale.gridItem]}><Icon name={icon as IconName} size={28} /><Text style={[s.gridText, scale.gridText]}>{title}</Text><Icon name="chevronRight" size={18} /></Pressable>)}</View>
    <View style={[s.nextVisit, scale.nextVisit]}><View><Text style={[s.visitTitle, scale.visitTitle]}>Ближайшая запись</Text><View style={[s.visitLine, scale.visitLine]}><Icon name="calendar" size={20} /><Text style={[s.visitText, scale.visitText]}>14 декабря</Text><View style={s.smallDot} /><Text style={[s.visitText, scale.visitText]}>10:30</Text></View><View style={[s.visitLine, scale.visitLine]}><Icon name="user" size={20} /><Text style={[s.visitText, scale.visitText]}>Терапевт</Text><View style={s.smallDot} /><Text style={[s.visitText, scale.visitText]}>Анна Сергеевна</Text></View><View style={[s.visitLine, scale.visitLine]}><VisitLocation /><Text style={[s.visitText, scale.visitText]}>Абая 44</Text></View></View><View style={[s.visitRight, scale.visitRight]}><View style={[s.confirmed, scale.confirmed]}><Icon name="check" size={16} color="#108D40" /><Text style={[s.confirmedText, scale.confirmedText]}>Подтверждено</Text></View></View></View>
    <View style={[s.adverseBanner, scale.adverseBanner]}><Waves /><View><Text style={[s.adverseTitle, scale.adverseTitle]}>Комплексный{"\n"}Check-up <Text style={[s.discount, scale.discount]}>-15%</Text></Text><Text style={[s.deadline, scale.deadline]}>До 31 декабря</Text></View><Image source={require("../../assets/mydoc/blank-with-heart.png")} style={[s.heart, scale.heart]} resizeMode="contain" /></View>
    <Modal visible={picker} transparent animationType="fade" onRequestClose={() => setPicker(false)}><Pressable style={s.modalBackdrop} onPress={() => setPicker(false)}><View style={s.modalCard}>{addresses.map((item) => <Pressable key={item} style={s.addressOption} onPress={() => { setAddress(item); setPicker(false); }}><Text style={s.selectText}>{item}</Text></Pressable>)}</View></Pressable></Modal>
  </ScrollView><View style={s.footer}><View style={[s.bottomNav, { paddingBottom: insets.bottom }]}>{[["Главная", "home"], ["Записи", "calendar"], ["Медкарта", "medcard"], ["Профиль", "user"]].map(([title, icon], index) => <Pressable key={title} style={[s.navItem, index === 0 && s.navActive]}><NavIcon name={icon as "home" | "calendar" | "medcard" | "user"} active={index === 0} /><Text style={[s.navText, index === 0 && s.navTextActive]}>{title}</Text></Pressable>)}</View></View></View>;
}

const scale = StyleSheet.create({
  waveSvg: { position: "absolute", bottom: 0 },
  arrowNudge: { transform: [{ translateY: 1 }] },
  greeting: { marginTop: 14, fontSize: 20, lineHeight: 24 },
  select: { marginTop: 10, height: 46, paddingHorizontal: 14 },
  selectText: { fontSize: 15 },
  appointment: { height: "auto", marginTop: 14, padding: 16 },
  appointmentCopy: { width: "56%" },
  appointmentTitle: { fontSize: 24, lineHeight: 26 },
  appointmentText: { marginTop: 7, fontSize: 13, lineHeight: 16 },
  pinkButton: { marginTop: 11, width: 150, height: 34, borderRadius: 17 },
  pinkButtonText: { fontSize: 15, lineHeight: 18 },
  stethoscope: { width: 146, height: 126 },
  sectionTitle: { marginTop: 20, fontSize: 20 },
  grid: { marginTop: 12, rowGap: 9 },
  gridItem: { height: 56 },
  gridText: { fontSize: 15, lineHeight: 17 },
  nextVisit: { height: 138, marginTop: 18, paddingHorizontal: 18, paddingVertical: 14 },
  visitRight: { position: "absolute", right: 16, top: 14, bottom: 14 },
  visitTitle: { fontSize: 18, marginBottom: 10 },
  visitLine: { height: 25, gap: 7 },
  visitText: { fontSize: 15 },
  confirmed: { height: 26, paddingHorizontal: 7 },
  confirmedText: { fontSize: 11 },
  details: { height: 29, paddingHorizontal: 10 },
  detailsText: { fontSize: 12 },
  adverseBanner: { height: 110, marginTop: 16, paddingTop: 17, paddingLeft: 20 },
  adverseTitle: { fontSize: 20, lineHeight: 22 },
  discount: { fontSize: 22 },
  deadline: { marginTop: 12, fontSize: 14 },
  heart: { width: 120, height: 112, right: 0, top: -4 },
});

const s = StyleSheet.create({
  safe:{ flex:1, backgroundColor:"#FDF7FC" }, page:{ paddingHorizontal:14, paddingTop:8, paddingBottom:18 }, header:{ height:48, flexDirection:"row", alignItems:"center", justifyContent:"space-between" }, logo:{ width:90, height:48 }, headerActions:{ flexDirection:"row", gap:8 }, roundButton:{ width:40, height:40, borderRadius:20, backgroundColor:"#FAF2FA", alignItems:"center", justifyContent:"center" }, dot:{ position:"absolute", width:6, height:6, borderRadius:3, backgroundColor:"#E40163", top:7, right:8 }, initial:{ fontFamily:"Inter_700Bold", fontSize:18, color:"#363546" }, greeting:{ marginTop:12, fontFamily:"Inter_800ExtraBold", fontSize:18, color:"#211F31" }, select:{ alignSelf:"flex-start", marginTop:8, height:42, paddingHorizontal:12, borderWidth:1.5, borderColor:"#EFE6F1", borderRadius:12, backgroundColor:"#FEFEFE", alignItems:"center", flexDirection:"row", gap:10 }, selectText:{ fontFamily:"Inter_400Regular", fontSize:14, color:"#1A172C" }, appointment:{ height:148, marginTop:12, borderRadius:16, backgroundColor:"#FEEBF6", padding:14, overflow:"hidden", flexDirection:"row" }, waves:{ ...StyleSheet.absoluteFill }, appointmentCopy:{ width:"54%", zIndex:1 }, appointmentTitle:{ fontFamily:"Inter_700Bold", fontSize:22, lineHeight:24, color:"#201F31" }, appointmentText:{ marginTop:6, fontFamily:"Inter_400Regular", fontSize:12, lineHeight:15, letterSpacing:-.36, color:"#565366" }, pinkButton:{ marginTop:10, width:145, height:30, borderRadius:15, backgroundColor:"#ED0870", alignItems:"center", justifyContent:"center", flexDirection:"row", gap:10 }, pinkButtonText:{ fontFamily:"Inter_600SemiBold", fontSize:14, color:"#FEF9F7", letterSpacing:-.28 }, stethoscope:{ position:"absolute", width:140, height:120, right:-2, bottom:-2 }, sectionTitle:{ marginTop:18, fontFamily:"Inter_700Bold", fontSize:18, letterSpacing:-.36, color:"#221E35" }, grid:{ marginTop:10, flexDirection:"row", flexWrap:"wrap", rowGap:8, columnGap:6 }, gridItem:{ width:"49%", height:50, paddingHorizontal:14, borderRadius:12, backgroundColor:"#FCF3FA", borderWidth:1, borderColor:"#F1E9F4", flexDirection:"row", alignItems:"center", gap:14 }, gridText:{ flex:1, fontFamily:"Inter_500Medium", fontSize:14, lineHeight:15, letterSpacing:-.28, color:"#2A2C40" }, nextVisit:{ height:116, marginTop:16, borderWidth:1.5, borderColor:"#F4EBF5", borderRadius:12, backgroundColor:"#FEFAFE", padding:12, flexDirection:"row", justifyContent:"space-between" }, visitTitle:{ fontFamily:"Inter_700Bold", fontSize:16, color:"#08090A", marginBottom:8 }, visitLine:{ height:21, flexDirection:"row", alignItems:"center", gap:6 }, visitText:{ fontFamily:"Inter_400Regular", fontSize:13, color:"#14122A" }, smallDot:{ width:5, height:5, borderRadius:3, backgroundColor:"#59596F" }, visitRight:{ alignItems:"flex-end", justifyContent:"space-between" }, confirmed:{ height:24, paddingHorizontal:6, borderRadius:8, backgroundColor:"#E7F8EA", alignItems:"center", flexDirection:"row", gap:4 }, confirmedText:{ fontFamily:"Inter_400Regular", fontSize:10, color:"#108D40" }, details:{ height:22, paddingHorizontal:7, borderRadius:10, backgroundColor:"#FDEBF5", flexDirection:"row", alignItems:"center", gap:6, shadowColor:"#FDDFF0", shadowOffset:{ width:0, height:1.5 }, shadowOpacity:1, shadowRadius:1 }, detailsText:{ fontFamily:"Inter_500Medium", fontSize:10, color:"#33333E" }, adverseBanner:{ height:90, marginTop:14, borderRadius:16, paddingVertical:14, paddingLeft:20, backgroundColor:"#FEEEFA", overflow:"hidden" }, adverseTitle:{ zIndex:1, fontFamily:"Inter_700Bold", fontSize:16, lineHeight:18, color:"#171425" }, discount:{ fontFamily:"Inter_800ExtraBold", fontSize:18, color:"#F00C74" }, deadline:{ marginTop:10, fontFamily:"Inter_400Regular", fontSize:12, letterSpacing:-.24, color:"#434358" }, heart:{ position:"absolute", width:107, height:100, right:3, top:-6 }, footer:{ backgroundColor:"#FDF7FC" }, bottomNav:{ borderTopLeftRadius:16, borderTopRightRadius:16, paddingHorizontal:16, paddingTop:8, backgroundColor:"#FDFDFD", flexDirection:"row", justifyContent:"space-between" }, navItem:{ minWidth:64, alignItems:"center", paddingVertical:8, paddingHorizontal:7, borderRadius:16 }, navActive:{ backgroundColor:"#FEFEFE" }, navText:{ marginTop:6, fontFamily:"Inter_400Regular", fontSize:10, color:"#33333E" }, navTextActive:{ fontFamily:"Inter_700Bold", color:"#DF0161" }, modalBackdrop:{ flex:1, justifyContent:"center", padding:28, backgroundColor:"rgba(33,31,49,.25)" }, modalCard:{ borderRadius:16, backgroundColor:"#fff", overflow:"hidden" }, addressOption:{ padding:18, borderBottomWidth:1, borderBottomColor:"#EFE6F1" },
});
