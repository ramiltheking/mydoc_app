import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'core/app_localizations.dart';
import 'core/app_theme.dart';
import 'features/auth/presentation/start_screen.dart';

void main() => runApp(const MyDocApp());

class MyDocApp extends StatefulWidget {
  const MyDocApp({super.key});

  @override
  State<MyDocApp> createState() => _MyDocAppState();
}

class _MyDocAppState extends State<MyDocApp> {
  Locale _locale = const Locale('ru');

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'MyDoc',
    debugShowCheckedModeBanner: false,
    theme: AppTheme.light,
    darkTheme: AppTheme.dark,
    themeMode: ThemeMode.system,
    locale: _locale,
    supportedLocales: AppLocalizations.supportedLocales,
    localizationsDelegates: const [
      AppLocalizations.delegate,
      GlobalMaterialLocalizations.delegate,
      GlobalWidgetsLocalizations.delegate,
      GlobalCupertinoLocalizations.delegate,
    ],
    home: StartScreen(
      onChangeLocale:
          () => setState(
            () =>
                _locale =
                    _locale.languageCode == 'ru'
                        ? const Locale('kk')
                        : const Locale('ru'),
          ),
    ),
  );
}
