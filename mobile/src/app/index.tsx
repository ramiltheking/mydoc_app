import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import {
  clearSession,
  getCurrentUser,
  getSession,
  saveSession,
} from "../services/auth";
import StartScreen from "../screens/StartScreen";
import LoaderScreen from "../screens/LoaderScreen";

export default function Index() {
  const [route, setRoute] = useState<string | null>(null);
  useEffect(() => {
    void (async () => {
      const session = await getSession();
      if (!session) return setRoute("guest");
      try {
        const user = await getCurrentUser(session.token);
        if (user) {
          await saveSession(session.token, user);
          setRoute("/home");
        } else {
          await clearSession();
          setRoute("guest");
        }
      } catch {
        await clearSession();
        setRoute("guest");
      }
    })();
  }, []);
  if (!route) return <LoaderScreen />;
  if (route === "guest") return <StartScreen />;
  return <Redirect href="/home" />;
}
