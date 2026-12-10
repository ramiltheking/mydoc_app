import 'package:flutter/material.dart';

abstract final class AppColors {
  static const brand = Color(0xFFE9008B);
  static const brandDark = Color(0xFFC90076);
  static const white = Color(0xFFFFFFFF);
  static const background = Color(0xFFFCE3F2);
  static const backgroundWhite = Color(0xFFFCEEF7);
  static const textBlack = Color(0xFF000000);
  static const textPink = Color(0xFFFF008C);
  static const textGray = Color(0xFF616474);
  static const textBlue = Color(0xFF252A37);
  static const benefitBackground = Color(0xFFFCF2F8);
  static const waveFar = Color(0xFFFBCCE6);
  static const waveNear = Color(0xFFFC94CE);
  static const button = Color(0xFFF1047D);
  static const buttonText = Color(0xFFFCE2F0);
  static const backButton = Color(0xFFF3EEF5);
  static const loginHeading = Color(0xFF2A2F40);
  static const loginDescription = Color(0xFF565F6F);
  static const inputBackground = Color(0xFFFEF8FC);
  static const inputBorder = Color(0xFFEEE6F0);
  static const inputText = Color(0xFF292E3F);
  static const inputHint = Color(0xFF6B7384);
  static const seaLight = Color(0xFFFDE3F3);
  static const seaPink = Color(0xFFFDB9E1);
  static const seaDeep = Color(0xFFF78CC9);
  static const seaFarStart = Color(0xFFFAD9ED);
  static const seaPale = Color(0xFFFBEAF5);
  static const seaMiddleStart = Color(0xFFFBDDF0);
  static const seaMiddleEnd = Color(0xFFF8BBDC);
  static const seaFrontStart = Color(0xFFFBE0F0);
  static const seaFrontEnd = Color(0xFFF9B7DC);
  static const darkBackground = Color(0xFF141217);
  static const darkSurface = Color(0xFF211F24);
}

class AppPalette extends ThemeExtension<AppPalette> {
  const AppPalette({
    required this.accent,
    required this.accentText,
    required this.onAccent,
    required this.illustrationBackground,
  });
  final Color accent;
  final Color accentText;
  final Color onAccent;
  final Color illustrationBackground;

  static const light = AppPalette(
    accent: AppColors.brand,
    accentText: AppColors.brandDark,
    onAccent: AppColors.white,
    illustrationBackground: Color(0xFFFFF1F8),
  );
  static const dark = AppPalette(
    accent: Color(0xFFFF80BC),
    accentText: Color(0xFFFFA4CF),
    onAccent: Color(0xFF5E0039),
    illustrationBackground: Color(0xFF34212D),
  );

  @override
  AppPalette copyWith({
    Color? accent,
    Color? accentText,
    Color? onAccent,
    Color? illustrationBackground,
  }) => AppPalette(
    accent: accent ?? this.accent,
    accentText: accentText ?? this.accentText,
    onAccent: onAccent ?? this.onAccent,
    illustrationBackground:
        illustrationBackground ?? this.illustrationBackground,
  );

  @override
  AppPalette lerp(covariant ThemeExtension<AppPalette>? other, double t) {
    if (other is! AppPalette) return this;
    return AppPalette(
      accent: Color.lerp(accent, other.accent, t)!,
      accentText: Color.lerp(accentText, other.accentText, t)!,
      onAccent: Color.lerp(onAccent, other.onAccent, t)!,
      illustrationBackground:
          Color.lerp(illustrationBackground, other.illustrationBackground, t)!,
    );
  }
}
