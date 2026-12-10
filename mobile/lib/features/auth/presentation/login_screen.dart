import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../../../core/app_colors.dart';
import '../../../core/app_localizations.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _waves = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 9000),
  )..repeat();
  final _phone = TextEditingController();

  @override
  void dispose() {
    _waves.dispose();
    _phone.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final text = AppLocalizations.of(context);
    return Scaffold(
      backgroundColor: AppColors.background,
      resizeToAvoidBottomInset: true,
      body: SafeArea(
        bottom: false,
        child: LayoutBuilder(
          builder:
              (context, constraints) => Stack(
                children: [
                  Positioned(
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 250,
                    child: IgnorePointer(
                      child: AnimatedBuilder(
                        animation: _waves,
                        builder:
                            (context, child) =>
                                CustomPaint(painter: _SeaPainter(_waves.value)),
                      ),
                    ),
                  ),
                  Positioned(
                    right: -35,
                    bottom: 0,
                    child: IgnorePointer(
                      child: Transform.rotate(
                        angle: -15 * math.pi / 180,
                        child: Image.asset(
                          'assets/images/phonendoscop.png',
                          width: 245,
                          height: 220,
                          fit: BoxFit.contain,
                        ),
                      ),
                    ),
                  ),
                  SingleChildScrollView(
                    child: SizedBox(
                      height: math.max(constraints.maxHeight, 470),
                      child: Stack(
                        children: [
                          Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 14),
                            child: Stack(
                              children: [
                                Padding(
                                  padding: EdgeInsets.only(
                                    top:
                                        math.max(
                                          MediaQuery.sizeOf(context).height <
                                                  700
                                              ? 24
                                              : 44,
                                          MediaQuery.viewPaddingOf(
                                                context,
                                              ).top +
                                              12,
                                        ) -
                                        MediaQuery.viewPaddingOf(context).top,
                                  ),
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.stretch,
                                    children: [
                                      Center(
                                        child: Transform.scale(
                                          scale: 1.8,
                                          child: Image.asset(
                                            'assets/images/logo.png',
                                            width: 170,
                                            height:
                                                MediaQuery.sizeOf(
                                                          context,
                                                        ).height <
                                                        700
                                                    ? 80
                                                    : 100,
                                            fit: BoxFit.contain,
                                          ),
                                        ),
                                      ),
                                      const SizedBox(height: 50),
                                      Text(
                                        text.loginTitle,
                                        textAlign: TextAlign.center,
                                        style: const TextStyle(
                                          color: AppColors.loginHeading,
                                          fontSize: 32,
                                          fontWeight: FontWeight.w800,
                                          letterSpacing: -.64,
                                          height: 1.1,
                                        ),
                                      ),
                                      const SizedBox(height: 12),
                                      Text(
                                        text.loginDescription,
                                        textAlign: TextAlign.center,
                                        style: const TextStyle(
                                          color: AppColors.loginDescription,
                                          fontSize: 16,
                                          fontWeight: FontWeight.w500,
                                          height: 1.3,
                                        ),
                                      ),
                                      const SizedBox(height: 32),
                                      Container(
                                        height: 56,
                                        decoration: BoxDecoration(
                                          color: AppColors.inputBackground,
                                          borderRadius: BorderRadius.circular(
                                            14,
                                          ),
                                          border: Border.all(
                                            color: AppColors.inputBorder,
                                            width: 1.5,
                                          ),
                                        ),
                                        padding: const EdgeInsets.symmetric(
                                          horizontal: 16,
                                        ),
                                        child: Row(
                                          children: [
                                            const Text(
                                              '+7 ',
                                              style: TextStyle(
                                                color: AppColors.inputText,
                                                fontWeight: FontWeight.w500,
                                                fontSize: 16,
                                              ),
                                            ),
                                            Expanded(
                                              child: TextField(
                                                controller: _phone,
                                                keyboardType:
                                                    TextInputType.phone,
                                                inputFormatters: [
                                                  _PhoneFormatter(),
                                                ],
                                                style: const TextStyle(
                                                  color: AppColors.inputText,
                                                  fontWeight: FontWeight.w500,
                                                  fontSize: 16,
                                                ),
                                                decoration:
                                                    const InputDecoration(
                                                      hintText: '7XX XXX XX XX',
                                                      hintStyle: TextStyle(
                                                        color:
                                                            AppColors.inputHint,
                                                        fontWeight:
                                                            FontWeight.w500,
                                                        fontSize: 16,
                                                      ),
                                                      border: InputBorder.none,
                                                      isCollapsed: true,
                                                    ),
                                              ),
                                            ),
                                          ],
                                        ),
                                      ),
                                      const SizedBox(height: 24),
                                      FilledButton(
                                        onPressed: () {},
                                        style: FilledButton.styleFrom(
                                          backgroundColor: AppColors.button,
                                          foregroundColor: AppColors.buttonText,
                                          minimumSize: const Size.fromHeight(
                                            58,
                                          ),
                                          shape: RoundedRectangleBorder(
                                            borderRadius: BorderRadius.circular(
                                              18,
                                            ),
                                          ),
                                        ),
                                        child: Text(
                                          text.getCode,
                                          style: const TextStyle(
                                            fontSize: 16,
                                            fontWeight: FontWeight.w600,
                                            letterSpacing: -.32,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                Positioned(
                                  top: 16,
                                  left: 0,
                                  child: Material(
                                    color: AppColors.backButton,
                                    shape: const CircleBorder(),
                                    child: InkWell(
                                      key: const Key('login_back'),
                                      customBorder: const CircleBorder(),
                                      onTap: () => Navigator.of(context).pop(),
                                      child: SizedBox(
                                        width: 34,
                                        height: 34,
                                        child: Center(
                                          child: SvgPicture.asset(
                                            'assets/icons/chevron-left.svg',
                                            width: 20,
                                            height: 20,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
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
      ),
    );
  }
}

class _PhoneFormatter extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(
    TextEditingValue oldValue,
    TextEditingValue newValue,
  ) {
    String digits(String value) => value.replaceAll(RegExp(r'[^0-9]'), '');
    String format(String value) {
      final raw = digits(value);
      final limited = raw.substring(0, math.min(raw.length, 10));
      final buffer = StringBuffer();
      for (var i = 0; i < limited.length; i++) {
        if (i == 3 || i == 6 || i == 8) buffer.write(' ');
        buffer.write(limited[i]);
      }
      return buffer.toString();
    }

    final formatted = format(newValue.text);
    final cursor =
        format(
          newValue.text.substring(
            0,
            newValue.selection.end.clamp(0, newValue.text.length),
          ),
        ).length;
    return TextEditingValue(
      text: formatted,
      selection: TextSelection.collapsed(offset: cursor),
    );
  }
}

class _SeaPainter extends CustomPainter {
  _SeaPainter(this.phase);
  final double phase;
  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    Path wave(double base, double amplitude, double offset, double direction) {
      final path = Path();
      for (var i = 0; i <= 100; i++) {
        final x = i / 100;
        final angle =
            x * math.pi * 2 + offset + direction * phase * math.pi * 2;
        final y = h * (base + amplitude * math.sin(angle));
        if (i == 0) {
          path.moveTo(0, y);
        } else {
          path.lineTo(x * w, y);
        }
      }
      return path
        ..lineTo(w, h)
        ..lineTo(0, h)
        ..close();
    }

    final far = wave(.25, .075, 0, 1);
    final middle = wave(.45, .065, 1.4, -1);
    final front = wave(.67, .065, 2.4, 1);
    void draw(Path path, Color start, Color end) {
      final paint =
          Paint()
            ..shader = LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [start, end],
            ).createShader(Offset.zero & size);
      canvas.drawPath(path, paint);
    }

    draw(far, AppColors.seaFarStart, AppColors.seaPale);
    draw(middle, AppColors.seaMiddleStart, AppColors.seaMiddleEnd);
    draw(front, AppColors.seaMiddleEnd, AppColors.seaFrontEnd);
  }

  @override
  bool shouldRepaint(covariant _SeaPainter oldDelegate) =>
      oldDelegate.phase != phase;
}
