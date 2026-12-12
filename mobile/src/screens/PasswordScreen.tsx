import { useState } from "react";
import { ActivityIndicator, Alert, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { AnimatedPressable as Pressable } from "../components/AnimatedPressable";
import { AuthScreen, authStyles as s } from "../components/AuthScreen";
import { language, translations } from "../i18n";
import { login, saveSession } from "../services/auth";

function LockIcon() {
  return (
    <Svg width={26} height={26} viewBox="0 0 26 26" fill="none">
      <Path
        d="M7.15 9.533V8.543C7.15 5.251 9.759 2.6 13 2.6s5.85 2.651 5.85 5.943v.99m-11.7 0c-1.073 0-1.95.892-1.95 1.981v9.905c0 1.09.877 1.981 1.95 1.981h11.7c1.073 0 1.95-.891 1.95-1.981v-9.905c0-1.09-.877-1.981-1.95-1.981m-11.7 0h11.7M13 17.55v-2.6"
        stroke="#EF0277"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
function EyeIcon({ closed }: { closed: boolean }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d={
          closed
            ? "m20.4 19.5-15-15m4.8 5.942A2.335 2.335 0 0 0 9.6 11.986a2.36 2.36 0 0 0 3.993 1.747m6.846.588c.826-1.237 1.161-2.245 1.161-2.245S19.415 5.1 12 5.1c-.416 0-.817.022-1.2.063m6.6 12.186c-1.377.879-3.15 1.5-5.4 1.463C4.677 18.693 2.4 12.076 2.4 12.076s1.058-3.378 4.2-5.433"
            : "M21.6 12.119S19.323 18.975 12 18.856C4.677 18.736 2.4 12.119 2.4 12.119S4.585 5.143 12 5.143s9.6 6.976 9.6 6.976ZM14.4 12.03a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0Z"
        }
        stroke="#414152"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
export default function PasswordScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const t = translations[language];
  const submit = async () => {
    if (!userId || !password) return;
    setIsLoading(true);
    try {
      const result = await login(Number(userId), password);
      if (!result.success) {
        Alert.alert(t.loginTitle, t.incorrectPassword, [{ text: "OK" }]);
        return;
      }
      await saveSession(result.token, result.user);
      router.replace("/home");
    } catch {
      Alert.alert(t.loginTitle, t.requestError, [{ text: "OK" }]);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthScreen waveImage={require("../../assets/mydoc/shield.png")}>
      <Text style={s.title}>{t.passwordTitle}</Text>
      <View style={{ height: 12 }} />
      <Text style={s.subtitle}>{t.passwordDescription}</Text>
      <View style={{ height: 32 }} />
      <View style={s.inputBox}>
        <LockIcon />
        <View style={{ width: 14 }} />
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoComplete="password"
          placeholder={t.password}
          placeholderTextColor="#9B9BAB"
          style={[s.input, { flex: 1, padding: 0 }]}
        />
        <Pressable
          onPress={() => setVisible((value) => !value)}
          style={{ marginLeft: 12 }}
        >
          <EyeIcon closed={!visible} />
        </Pressable>
      </View>
      <View style={{ height: 24 }} />
      <Pressable
        style={[s.button, isLoading && s.buttonDisabled]}
        disabled={isLoading}
        onPress={submit}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={s.buttonText}>{t.login}</Text>
        )}
      </Pressable>
      <View style={{ height: 26 }} />
      <Pressable
        onPress={() =>
          Alert.alert(t.forgotPassword, t.forgotPasswordMessage, [
            { text: "OK" },
          ])
        }
      >
        <Text
          style={{
            textAlign: "center",
            fontFamily: "Inter_600SemiBold",
            fontSize: 16,
            color: "#EF3A92",
          }}
        >
          {t.forgotPassword}
        </Text>
      </Pressable>
    </AuthScreen>
  );
}
