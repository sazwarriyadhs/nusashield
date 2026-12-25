import 'package:flutter_test/flutter_test.dart';
import 'package:nusashield_mobile_protection/main.dart';

void main() {
  testWidgets('NusaShield application renders successfully', (tester) async {
    await tester.pumpWidget(const NusaShieldApp());

    expect(find.text('NUSASHIELD'), findsOneWidget);
    expect(find.text('MOBILE PROTECTION'), findsOneWidget);
  });
}