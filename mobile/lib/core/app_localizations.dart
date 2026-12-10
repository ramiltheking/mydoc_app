import 'package:flutter/widgets.dart';

class AppLocalizations {
  const AppLocalizations(this.locale);
  final Locale locale;
  static const supportedLocales = [Locale('ru'), Locale('kk')];
  static const delegate = _AppLocalizationsDelegate();
  static AppLocalizations of(BuildContext context) =>
      Localizations.of<AppLocalizations>(context, AppLocalizations)!;
  bool get isRussian => locale.languageCode == 'ru';
  String get greeting => isRussian ? 'Добро пожаловать\nв ' : 'Қош келдіңіз\n';
  String get description =>
      isRussian
          ? 'Ваше здоровье — в одном\nприложении'
          : 'Денсаулығыңыз — бір\nқолданбада';
  String get appointment =>
      isRussian ? 'Запись\nна прием' : 'Қабылдауға\nжазылу';
  String get medicalCard =>
      isRussian ? 'Медкарта\nи результаты' : 'Медкарта\nжәне нәтижелер';
  String get reminders =>
      isRussian ? 'Напоминания\nо визитах' : 'Қабылдау туралы\nескертулер';
  String get language => isRussian ? 'Рус' : 'Қаз';
  String get welcome =>
      isRussian
          ? 'Ваше здоровье —\nв надёжных руках'
          : 'Денсаулығыңыз —\nсенімді қолда';
  String get subtitle =>
      isRussian
          ? 'Записывайтесь к врачу, храните документы\nи заботьтесь о себе в одном приложении.'
          : 'Дәрігерге жазылыңыз, құжаттарды сақтаңыз\nжәне өзіңізге бір қолданбада қамқор болыңыз.';
  String get signIn => isRussian ? 'Войти в приложение' : 'Қолданбаға кіру';
  String get loginTitle => isRussian ? 'Вход в приложение' : 'Қолданбаға кіру';
  String get loginDescription =>
      isRussian
          ? 'Введите номер телефона, чтобы\nполучить код подтверждения'
          : 'Растау кодын алу үшін\nтелефон нөміріңізді енгізіңіз';
  String get getCode => isRussian ? 'Получить код' : 'Код алу';
  String get createAccount => isRussian ? 'Создать аккаунт' : 'Тіркелгі жасау';
  String get agreement =>
      isRussian
          ? 'Продолжая, вы соглашаетесь с условиями\nпользовательского соглашения.'
          : 'Жалғастыра отырып, сіз пайдаланушы\nкелісімінің шарттарымен келісесіз.';
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();
  @override
  bool isSupported(Locale locale) => AppLocalizations.supportedLocales.any(
    (item) => item.languageCode == locale.languageCode,
  );
  @override
  Future<AppLocalizations> load(Locale locale) async =>
      AppLocalizations(locale);
  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}
