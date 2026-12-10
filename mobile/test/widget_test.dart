// This is a basic Flutter widget test.
//
// To perform an interaction with a widget in your test, use the WidgetTester
// utility in the flutter_test package. For example, you can send tap and scroll
// gestures. You can also use WidgetTester to find child widgets in the widget
// tree, read text, and verify that the values of widget properties are correct.

import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/material.dart';
import 'package:mobile/main.dart';

void main() {
  testWidgets('shows Russian start screen and changes language', (
    tester,
  ) async {
    await tester.pumpWidget(const MyDocApp());
    await tester.pump(const Duration(milliseconds: 100));

    expect(find.text('Войти в приложение'), findsOneWidget);
    expect(find.text('Создать аккаунт'), findsNothing);
    await tester.ensureVisible(find.text('Войти в приложение'));
    await tester.pump();
    await tester.tap(find.text('Войти в приложение'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Вход в приложение'), findsOneWidget);
    await tester.enterText(find.byType(TextField), '7771234567');
    expect(find.text('777 123 45 67'), findsOneWidget);
    await tester.tap(find.byKey(const Key('login_back')));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Войти в приложение'), findsOneWidget);
  });
}
