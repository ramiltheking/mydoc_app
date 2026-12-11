export const translations = {
  ru: {
    greeting: "Добро пожаловать\nв ",
    description: "Ваше здоровье — в одном\nприложении",
    appointment: "Запись\nна прием",
    medicalCard: "Медкарта\nи результаты",
    reminders: "Напоминания\nо визитах",
    signIn: "Войти в приложение",
    loginTitle: "Вход в приложение",
    loginDescription:
      "Введите номер телефона, чтобы\nполучить код подтверждения",
    getCode: "Получить код",
    back: "Назад",
    next: "Далее",
  },
  kk: {
    greeting: "Қош келдіңіз\n",
    description: "Денсаулығыңыз — бір\nқолданбада",
    appointment: "Қабылдауға\nжазылу",
    medicalCard: "Медкарта\nжәне нәтижелер",
    reminders: "Қабылдау туралы\nескертулер",
    signIn: "Қолданбаға кіру",
    loginTitle: "Қолданбаға кіру",
    loginDescription: "Растау кодын алу үшін\nтелефон нөміріңізді енгізіңіз",
    getCode: "Код алу",
    back: "Артқа",
    next: "Келесі",
  },
};
export type Language = keyof typeof translations;
export const language: Language = "ru";
