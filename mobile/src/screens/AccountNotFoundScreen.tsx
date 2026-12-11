import { Image, Text, View } from "react-native";
import { AuthScreen, authStyles as s } from "../components/AuthScreen";
import { AnimatedPressable as Pressable } from "../components/AnimatedPressable";
import { language, translations } from "../i18n";
const blankAccount = require("../../assets/mydoc/blank-account.png");
export default function AccountNotFoundScreen() { const t = translations[language]; return <AuthScreen><Image source={blankAccount} resizeMode="contain" style={{ alignSelf: "center", width: 230, height: 203 }} /><View style={{ height: 24 }} /><Text style={s.title}>{t.accountNotFoundTitle}</Text><View style={{ height: 12 }} /><Text style={s.subtitle}>{t.accountNotFoundDescription}</Text><View style={{ height: 36 }} /><Pressable style={s.button} onPress={() => {}}><Text style={s.buttonText}>{t.register}</Text></Pressable></AuthScreen>; }
