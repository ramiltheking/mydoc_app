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
    login: "Войти",
    register: "Зарегистрироваться",
    password: "Пароль",
    passwordTitle: "Введите пароль",
    passwordDescription: "Введите пароль от вашего аккаунта",
    forgotPassword: "Забыли пароль?",
    forgotPasswordMessage: "На момент проведения хакатона данная функция отключена, чтобы избежать проблем с неподходящим под тестового пользователя паролем",
    accountNotFoundTitle: "Аккаунт не найден",
    accountNotFoundDescription: "По этому номеру телефона\nнет зарегистрированного\nаккаунта",
    welcomeBack: "Здравствуйте,",
    incorrectPassword: "Неверно введенный пароль",
    requestError: "Не удалось выполнить запрос. Попробуйте ещё раз.",
    error:{
      notFoundUser: "Пользователь не найден.\nХотите зарегистрироваться?"
    }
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
    login: "Кіру",
    register: "Тіркелу",
    password: "Құпиясөз",
    passwordTitle: "Құпиясөзді енгізіңіз",
    passwordDescription: "Аккаунтыңыздың құпиясөзін енгізіңіз",
    forgotPassword: "Құпиясөзді ұмыттыңыз ба?",
    forgotPasswordMessage: "Хакатон кезінде тест қолданушысына сәйкес келмейтін құпиясөз мәселелерін болдырмау үшін бұл функция өшірілді",
    accountNotFoundTitle: "Аккаунт табылмады",
    accountNotFoundDescription: "Осы телефон нөмірі бойынша\nтіркелген аккаунт жоқ",
    welcomeBack: "Сәлеметсіз бе,",
    incorrectPassword: "Құпиясөз қате енгізілді",
    requestError: "Сұрауды орындау мүмкін болмады. Қайталап көріңіз.",
    error: {
      notFoundUser: "Пайдаланушы табылмады. \nТіркелгіңіз келе ме?"
    }
  },
};
export type Language = keyof typeof translations;
export const language: Language = "ru";
