import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';

abstract final class AppTheme {
  static ThemeData get light => _create(Brightness.light, AppPalette.light);
  static ThemeData get dark => _create(Brightness.dark, AppPalette.dark);
  static ThemeData _create(Brightness brightness, AppPalette palette) =>
      ThemeData(
        useMaterial3: true,
        brightness: brightness,
        colorScheme: ColorScheme.fromSeed(
          seedColor: palette.accent,
          brightness: brightness,
          surface:
              brightness == Brightness.light
                  ? AppColors.background
                  : AppColors.darkSurface,
        ),
        scaffoldBackgroundColor:
            brightness == Brightness.light
                ? AppColors.background
                : AppColors.darkBackground,
        textTheme: GoogleFonts.interTextTheme(),
        extensions: [palette],
      );
}
