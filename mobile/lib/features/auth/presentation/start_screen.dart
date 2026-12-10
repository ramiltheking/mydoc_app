import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../../../core/app_colors.dart';
import '../../../core/app_localizations.dart';
import 'login_screen.dart';

class StartScreen extends StatefulWidget {
  const StartScreen({super.key, required this.onChangeLocale});
  final VoidCallback onChangeLocale;

  @override
  State<StartScreen> createState() => _StartScreenState();
}

class _StartScreenState extends State<StartScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _wave = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 5),
  )..repeat(reverse: true);

  @override
  void dispose() {
    _wave.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final text = AppLocalizations.of(context);
    final top = MediaQuery.paddingOf(context).top;
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: SystemUiOverlayStyle.dark,
      child: Scaffold(
        backgroundColor: AppColors.background,
        body: LayoutBuilder(
          builder:
              (context, viewport) => SingleChildScrollView(
                physics:
                    viewport.maxWidth > viewport.maxHeight
                        ? null
                        : const NeverScrollableScrollPhysics(),
                child: SizedBox(
                  height:
                      viewport.maxWidth > viewport.maxHeight
                          ? math.max(800, viewport.maxHeight)
                          : viewport.maxHeight,
                  child: LayoutBuilder(
                    builder:
                        (context, constraints) => ClipRect(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment:
                                      CrossAxisAlignment.stretch,
                                  children: [
                                    AnimatedBuilder(
                                      animation: _wave,
                                      builder:
                                          (context, child) => ClipPath(
                                            clipper: _HeaderWave(_wave.value),
                                            child: ColoredBox(
                                              color: AppColors.backgroundWhite,
                                              child: child,
                                            ),
                                          ),
                                      child: Padding(
                                        padding: EdgeInsets.fromLTRB(
                                          28,
                                          math.max(
                                            constraints.maxHeight < 700
                                                ? 24
                                                : 44,
                                            top + 12,
                                          ),
                                          28,
                                          constraints.maxHeight < 700 ? 35 : 58,
                                        ),
                                        child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                            Center(
                                              child: Transform.scale(
                                                scale: 1.8,
                                                child: Image.asset(
                                                  'assets/images/logo.png',
                                                  width: 170,
                                                  height:
                                                      constraints.maxHeight <
                                                              700
                                                          ? 80
                                                          : 100,
                                                  fit: BoxFit.contain,
                                                ),
                                              ),
                                            ),
                                            SizedBox(
                                              height:
                                                  constraints.maxHeight < 700
                                                      ? 18
                                                      : 36,
                                            ),
                                            Text.rich(
                                              TextSpan(
                                                style: const TextStyle(
                                                  color: AppColors.textBlack,
                                                  fontSize: 30,
                                                  height: 1,
                                                  letterSpacing: -.63,
                                                  fontWeight: FontWeight.bold,
                                                ),
                                                children: [
                                                  TextSpan(text: text.greeting),
                                                  const TextSpan(
                                                    text: 'MyDoc',
                                                    style: TextStyle(
                                                      color: AppColors.textPink,
                                                      fontSize: 36,
                                                      fontWeight:
                                                          FontWeight.w800,
                                                      letterSpacing: -.756,
                                                    ),
                                                  ),
                                                ],
                                              ),
                                            ),
                                            const SizedBox(height: 14),
                                            Text(
                                              text.description,
                                              style: const TextStyle(
                                                color: AppColors.textGray,
                                                fontSize: 16,
                                                letterSpacing: .08,
                                                height: 1.25,
                                              ),
                                            ),
                                          ],
                                        ),
                                      ),
                                    ),
                                    Expanded(
                                      child: LayoutBuilder(
                                        builder:
                                            (
                                              context,
                                              illustrationConstraints,
                                            ) => Stack(
                                              clipBehavior: Clip.none,
                                              children: [
                                                AnimatedBuilder(
                                                  animation: _wave,
                                                  builder:
                                                      (
                                                        context,
                                                        child,
                                                      ) => Positioned(
                                                        right:
                                                            -185 +
                                                            _wave.value * 28,
                                                        top: -55,
                                                        child: Container(
                                                          width: 430,
                                                          height: 430,
                                                          decoration:
                                                              const BoxDecoration(
                                                                color:
                                                                    AppColors
                                                                        .waveFar,
                                                                shape:
                                                                    BoxShape
                                                                        .circle,
                                                              ),
                                                        ),
                                                      ),
                                                ),
                                                AnimatedBuilder(
                                                  animation: _wave,
                                                  builder:
                                                      (
                                                        context,
                                                        child,
                                                      ) => Positioned(
                                                        right:
                                                            -205 -
                                                            _wave.value * 7,
                                                        top: -19,
                                                        child: Container(
                                                          width: 390,
                                                          height: 390,
                                                          decoration:
                                                              const BoxDecoration(
                                                                color:
                                                                    AppColors
                                                                        .waveNear,
                                                                shape:
                                                                    BoxShape
                                                                        .circle,
                                                              ),
                                                        ),
                                                      ),
                                                ),
                                                Positioned(
                                                  right: -55,
                                                  top: 0,
                                                  child: SizedBox(
                                                    width: 370,
                                                    height:
                                                        constraints.maxHeight <
                                                                700
                                                            ? 435
                                                            : math.min(
                                                              435,
                                                              illustrationConstraints
                                                                  .maxHeight,
                                                            ),
                                                    child: ShaderMask(
                                                      blendMode:
                                                          BlendMode.dstIn,
                                                      shaderCallback:
                                                          (
                                                            bounds,
                                                          ) => const LinearGradient(
                                                            begin:
                                                                Alignment
                                                                    .topCenter,
                                                            end:
                                                                Alignment
                                                                    .bottomCenter,
                                                            colors: [
                                                              Colors.white,
                                                              Colors.white,
                                                              Colors
                                                                  .transparent,
                                                            ],
                                                            stops: [0, .78, 1],
                                                          ).createShader(
                                                            bounds,
                                                          ),
                                                      child: ClipRect(
                                                        child: OverflowBox(
                                                          alignment:
                                                              Alignment
                                                                  .topCenter,
                                                          minHeight: 435,
                                                          maxHeight: 435,
                                                          child: Image.asset(
                                                            'assets/images/start-screen-doctor.png',
                                                            width: 370,
                                                            height: 435,
                                                            fit: BoxFit.contain,
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                                if (constraints.maxHeight >=
                                                    700)
                                                  Positioned(
                                                    left: 0,
                                                    right: 0,
                                                    bottom: -2,
                                                    height: math.min(
                                                      100,
                                                      illustrationConstraints
                                                          .maxHeight,
                                                    ),
                                                    child: IgnorePointer(
                                                      child: DecoratedBox(
                                                        decoration: BoxDecoration(
                                                          gradient: LinearGradient(
                                                            begin:
                                                                Alignment
                                                                    .topCenter,
                                                            end:
                                                                Alignment
                                                                    .bottomCenter,
                                                            colors: [
                                                              AppColors
                                                                  .background
                                                                  .withValues(
                                                                    alpha: 0,
                                                                  ),
                                                              AppColors
                                                                  .background,
                                                            ],
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                Positioned(
                                                  left: 14,
                                                  top:
                                                      constraints.maxHeight <
                                                              700
                                                          ? 5
                                                          : 35,
                                                  child: Column(
                                                    crossAxisAlignment:
                                                        CrossAxisAlignment
                                                            .start,
                                                    children: [
                                                      _Benefit(
                                                        icon:
                                                            'assets/icons/arrow-right.svg',
                                                        label: text.appointment,
                                                      ),
                                                      const SizedBox(height: 8),
                                                      _Benefit(
                                                        icon:
                                                            'assets/icons/medical-card.svg',
                                                        label: text.medicalCard,
                                                      ),
                                                      const SizedBox(height: 8),
                                                      _Benefit(
                                                        icon:
                                                            'assets/icons/notification-icon.svg',
                                                        label: text.reminders,
                                                      ),
                                                    ],
                                                  ),
                                                ),
                                              ],
                                            ),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              Padding(
                                padding: const EdgeInsets.fromLTRB(
                                  14,
                                  12,
                                  14,
                                  40,
                                ),
                                child: FilledButton(
                                  onPressed:
                                      () => Navigator.of(context).push(
                                        MaterialPageRoute<void>(
                                          builder: (_) => const LoginScreen(),
                                        ),
                                      ),
                                  style: FilledButton.styleFrom(
                                    backgroundColor: AppColors.button,
                                    foregroundColor: AppColors.buttonText,
                                    minimumSize: const Size.fromHeight(58),
                                    padding: const EdgeInsets.symmetric(
                                      vertical: 15,
                                    ),
                                    shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(18),
                                    ),
                                  ),
                                  child: Row(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      Text(
                                        text.signIn,
                                        style: const TextStyle(
                                          fontSize: 16,
                                          fontWeight: FontWeight.w600,
                                          letterSpacing: -.32,
                                          height: 1,
                                        ),
                                      ),
                                      const SizedBox(width: 12),
                                      SvgPicture.asset(
                                        'assets/icons/arrow-right.svg',
                                        width: 20,
                                        height: 20,
                                        colorFilter: const ColorFilter.mode(
                                          AppColors.buttonText,
                                          BlendMode.srcIn,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                  ),
                ),
              ),
        ),
      ),
    );
  }
}

class _Benefit extends StatelessWidget {
  const _Benefit({required this.icon, required this.label});
  final String icon;
  final String label;
  @override
  Widget build(BuildContext context) => Container(
    width: 150,
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(
      color: AppColors.benefitBackground,
      borderRadius: BorderRadius.circular(16),
    ),
    child: Row(
      children: [
        SvgPicture.asset(
          icon,
          width: 23,
          height: 23,
          colorFilter: const ColorFilter.mode(
            AppColors.textPink,
            BlendMode.srcIn,
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Text(
            label,
            style: const TextStyle(
              color: AppColors.textBlue,
              fontSize: 12,
              fontWeight: FontWeight.w400,
              letterSpacing: -.24,
              height: 1.15,
            ),
          ),
        ),
      ],
    ),
  );
}

class _HeaderWave extends CustomClipper<Path> {
  _HeaderWave(this.phase);
  final double phase;
  @override
  Path getClip(Size size) =>
      Path()
        ..lineTo(0, size.height - 35)
        ..cubicTo(
          size.width * .22,
          size.height + 8 + math.sin(phase * math.pi) * 18,
          size.width * .36,
          size.height - 2 - phase * 12,
          size.width * .52,
          size.height - 30,
        )
        ..cubicTo(
          size.width * .75,
          size.height - 68 - math.sin(phase * math.pi) * 18,
          size.width * .82,
          size.height - 88 + phase * 12,
          size.width,
          size.height - 96,
        )
        ..lineTo(size.width, 0)
        ..close();
  @override
  bool shouldReclip(_HeaderWave oldClipper) => oldClipper.phase != phase;
}
