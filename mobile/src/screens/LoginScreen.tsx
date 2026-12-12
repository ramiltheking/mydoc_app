import { useState } from "react";
import { ActivityIndicator, Alert, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { AnimatedPressable as Pressable } from "../components/AnimatedPressable";
import { AuthScreen, authStyles as s } from "../components/AuthScreen";
import { language, translations } from "../i18n";
import { checkUser } from "../services/auth";

function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)]
    .filter(Boolean)
    .join(" ");
}
export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const t = translations[language];
  const checkPhone = async () => {
    if (!phone.trim()) return;
    setIsLoading(true);
    try {
      const result = await checkUser(phone);
      if (result.success)
        router.push({
          pathname: "/password",
          params: { userId: String(result.user.id) },
        });
      else router.push("/account-not-found");
    } catch {
      Alert.alert(t.loginTitle, t.requestError, [{ text: "OK" }]);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthScreen waveImage={require("../../assets/mydoc/phonendoscop.png")}>
      <Text style={s.title}>{t.loginTitle}</Text>
      <View style={{ height: 12 }} />
      <Text style={s.subtitle}>{t.loginDescription}</Text>
      <View style={{ height: 32 }} />
      <View style={s.inputBox}>
        <Text style={s.input}>+7 </Text>
        <TextInput
          value={phone}
          onChangeText={(value) => setPhone(formatPhone(value))}
          keyboardType="phone-pad"
          placeholder="7XX XXX XX XX"
          placeholderTextColor="#9B9BAB"
          style={[s.input, { flex: 1, padding: 0 }]}
        />
      </View>
      <View style={{ height: 24 }} />
      <Pressable
        style={[s.button, isLoading && s.buttonDisabled]}
        disabled={isLoading}
        onPress={checkPhone}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={s.buttonText}>{t.next}</Text>
        )}
      </Pressable>
    </AuthScreen>
  );
}
