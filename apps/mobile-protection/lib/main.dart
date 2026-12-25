import 'package:flutter/material.dart';

const navy = Color(0xFF0B1424);
const sidebar = Color(0xFF08111F);
const surface = Color(0xFF111D30);
const raised = Color(0xFF15243A);
const gold = Color(0xFFC8A96B);
const emerald = Color(0xFF087F5B);
const muted = Color(0xFFA8B3C5);
const white = Color(0xFFF5F7FA);

void main() {
  runApp(const NusaShieldApp());
}

class NusaShieldApp extends StatelessWidget {
  const NusaShieldApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'NusaShield Mobile Protection',
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: navy,
        colorScheme: const ColorScheme.dark(
          primary: gold,
          secondary: emerald,
          surface: surface,
        ),
        useMaterial3: true,
        fontFamily: 'Roboto',
      ),
      home: const MobileHome(),
    );
  }
}

class MobileHome extends StatefulWidget {
  const MobileHome({super.key});

  @override
  State<MobileHome> createState() => _MobileHomeState();
}

class _MobileHomeState extends State<MobileHome> {
  int selectedIndex = 0;
  bool english = false;

  String get greeting => english ? 'Welcome to NusaShield' : 'Selamat datang di NusaShield';

  final List<IconData> icons = const [
    Icons.shield_outlined,
    Icons.lock_outline,
    Icons.notifications_none,
    Icons.devices_outlined,
    Icons.support_agent_outlined,
  ];

  List<String> get navigation => english
      ? ['Home', 'Security', 'Alerts', 'Devices', 'Support']
      : ['Beranda', 'Keamanan', 'Notifikasi', 'Perangkat', 'Bantuan'];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: IndexedStack(
          index: selectedIndex,
          children: [
            _home(),
            _placeholder(Icons.lock_outline, english ? 'Account Security' : 'Keamanan Akun'),
            _placeholder(Icons.notifications_none, english ? 'Transaction Alerts' : 'Notifikasi Transaksi'),
            _placeholder(Icons.devices_outlined, english ? 'Trusted Devices' : 'Perangkat Terpercaya'),
            _placeholder(Icons.support_agent_outlined, english ? 'Help & Support' : 'Bantuan & Dukungan'),
          ],
        ),
      ),
      bottomNavigationBar: NavigationBar(
        backgroundColor: sidebar,
        indicatorColor: gold.withValues(alpha: 0.15),
        selectedIndex: selectedIndex,
        onDestinationSelected: (index) => setState(() => selectedIndex = index),
        destinations: List.generate(
          navigation.length,
          (index) => NavigationDestination(
            icon: Icon(icons[index]),
            selectedIcon: Icon(icons[index], color: gold),
            label: navigation[index],
          ),
        ),
      ),
    );
  }

  Widget _home() {
    return CustomScrollView(
      slivers: [
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 12),
            child: Row(
              children: [
                Image.asset(
              'assets/branding/nusashield-bankguard-gold.png',
              width: 150,
              height: 100,
              fit: BoxFit.contain,
            ),
                const Spacer(),
                IconButton(
                  tooltip: 'Language',
                  onPressed: () => setState(() => english = !english),
                  icon: const Icon(Icons.language, color: gold),
                ),
              ],
            ),
          ),
        ),
        SliverToBoxAdapter(child: _hero()),
        SliverToBoxAdapter(child: _demoNotice()),
        SliverToBoxAdapter(
          child: _sectionTitle(
            english ? 'Your Protection' : 'Perlindungan Anda',
            english ? 'Your digital security at a glance' : 'Ringkasan keamanan digital Anda',
          ),
        ),
        SliverToBoxAdapter(child: _securityStatus()),
        SliverToBoxAdapter(
          child: _sectionTitle(
            english ? 'Security Services' : 'Layanan Keamanan',
            english ? 'Explore your protection features' : 'Jelajahi fitur perlindungan Anda',
          ),
        ),
        SliverToBoxAdapter(child: _serviceGrid()),
        SliverToBoxAdapter(
          child: _sectionTitle(
            english ? 'Stay Protected' : 'Tetap Terlindungi',
            english ? 'Essential banking safety reminders' : 'Panduan keamanan perbankan',
          ),
        ),
        SliverToBoxAdapter(child: _safetyTips()),
        const SliverToBoxAdapter(child: SizedBox(height: 28)),
      ],
    );
  }

  Widget _hero() {
    return Container(
      height: 255,
      margin: const EdgeInsets.fromLTRB(16, 8, 16, 18),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: gold.withValues(alpha: 0.25)),
      ),
      child: Stack(
        fit: StackFit.expand,
        children: [
          Image.asset(
            'assets/images/customer-security-hero.png',
            fit: BoxFit.cover,
          ),
          DecoratedBox(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.centerLeft,
                end: Alignment.centerRight,
                colors: [
                  sidebar.withValues(alpha: 0.97),
                  sidebar.withValues(alpha: 0.78),
                  sidebar.withValues(alpha: 0.12),
                ],
                stops: const [0, 0.58, 1],
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(22),
            child: Align(
              alignment: Alignment.centerLeft,
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 270),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'CUSTOMER SECURITY',
                      style: TextStyle(
                        color: gold, fontSize: 10,
                        letterSpacing: 2, fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(
                      greeting,
                      style: const TextStyle(
                        color: white, fontSize: 25,
                        height: 1.15, fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 10),
                    Text(
                      english
                          ? 'Digital protection and banking security in one place.'
                          : 'Perlindungan digital dan keamanan perbankan dalam satu tempat.',
                      style: const TextStyle(
                        color: Color(0xFFD0D7E2), fontSize: 12, height: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _demoNotice() {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: gold.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: gold.withValues(alpha: 0.25)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(Icons.info_outline, color: gold, size: 20),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  english ? 'Demonstration environment' : 'Lingkungan demonstrasi',
                  style: const TextStyle(color: white, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 5),
                Text(
                  english
                      ? 'Bank authentication and live account connections are not enabled.'
                      : 'Autentikasi bank dan koneksi rekening nyata belum diaktifkan.',
                  style: const TextStyle(color: muted, fontSize: 11, height: 1.5),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _sectionTitle(String title, String subtitle) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 26, 20, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(
            color: white, fontSize: 19, fontWeight: FontWeight.bold,
          )),
          const SizedBox(height: 5),
          Text(subtitle, style: const TextStyle(color: muted, fontSize: 11)),
        ],
      ),
    );
  }

  Widget _securityStatus() {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 16),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFF142A36), Color(0xFF111D30)],
        ),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: emerald.withValues(alpha: 0.35)),
      ),
      child: Row(
        children: [
          Container(
            width: 52,
            height: 52,
            decoration: BoxDecoration(
              color: emerald.withValues(alpha: 0.16),
              shape: BoxShape.circle,
            ),
            child: const Icon(Icons.shield_outlined, color: Color(0xFF65D6A5), size: 28),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(english ? 'Protection overview' : 'Status perlindungan',
                    style: const TextStyle(color: white, fontWeight: FontWeight.bold)),
                const SizedBox(height: 5),
                Text(
                  english ? 'Waiting for secure account connection' : 'Menunggu koneksi akun yang aman',
                  style: const TextStyle(color: muted, fontSize: 11),
                ),
              ],
            ),
          ),
          const Icon(Icons.chevron_right, color: gold),
        ],
      ),
    );
  }

  Widget _serviceGrid() {
    final services = english
        ? [
            ['Account Protection', 'Manage account security information', Icons.shield_outlined],
            ['Transaction Alerts', 'Stay informed about account activity', Icons.notifications_active_outlined],
            ['Trusted Devices', 'Review your trusted devices', Icons.devices_outlined],
            ['Report Fraud', 'Report suspicious activity', Icons.report_gmailerrorred_outlined],
          ]
        : [
            ['Perlindungan Akun', 'Informasi keamanan akun Anda', Icons.shield_outlined],
            ['Notifikasi Transaksi', 'Informasi aktivitas rekening', Icons.notifications_active_outlined],
            ['Perangkat Terpercaya', 'Informasi perangkat yang digunakan', Icons.devices_outlined],
            ['Laporkan Penipuan', 'Laporkan aktivitas mencurigakan', Icons.report_gmailerrorred_outlined],
          ];

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: services.length,
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          mainAxisSpacing: 11,
          crossAxisSpacing: 11,
          childAspectRatio: 1.12,
        ),
        itemBuilder: (context, index) {
          final item = services[index];
          return Container(
            padding: const EdgeInsets.all(15),
            decoration: BoxDecoration(
              color: surface,
              borderRadius: BorderRadius.circular(17),
              border: Border.all(color: Colors.white.withValues(alpha: 0.07)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(item[2] as IconData, color: gold, size: 23),
                const Spacer(),
                Text(item[0] as String, style: const TextStyle(
                  color: white, fontSize: 12, fontWeight: FontWeight.bold,
                )),
                const SizedBox(height: 5),
                Text(item[1] as String, style: const TextStyle(
                  color: muted, fontSize: 10, height: 1.4,
                )),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _safetyTips() {
    final tips = english
        ? [
            ['Never share your OTP', 'Never share your OTP, PIN, or password.'],
            ['Check every link', 'Avoid suspicious links claiming to be your bank.'],
            ['Contact official channels', 'Report suspicious activity through official bank channels.'],
          ]
        : [
            ['Jangan bagikan OTP', 'Jangan pernah membagikan OTP, PIN, atau kata sandi.'],
            ['Periksa setiap tautan', 'Hindari tautan mencurigakan yang mengatasnamakan bank.'],
            ['Hubungi kanal resmi', 'Laporkan aktivitas mencurigakan melalui kanal resmi bank.'],
          ];

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Column(
        children: List.generate(tips.length, (index) {
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            padding: const EdgeInsets.all(15),
            decoration: BoxDecoration(
              color: surface,
              borderRadius: BorderRadius.circular(14),
            ),
            child: Row(
              children: [
                Text('0${index + 1}', style: const TextStyle(
                  color: gold, fontWeight: FontWeight.bold, fontSize: 17,
                )),
                const SizedBox(width: 15),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(tips[index][0], style: const TextStyle(
                        color: white, fontWeight: FontWeight.w600, fontSize: 12,
                      )),
                      const SizedBox(height: 4),
                      Text(tips[index][1], style: const TextStyle(
                        color: muted, fontSize: 10, height: 1.4,
                      )),
                    ],
                  ),
                ),
              ],
            ),
          );
        }),
      ),
    );
  }

  Widget _placeholder(IconData icon, String title) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, color: gold, size: 48),
            const SizedBox(height: 18),
            Text(title, style: const TextStyle(
              color: white, fontSize: 21, fontWeight: FontWeight.bold,
            )),
            const SizedBox(height: 10),
            Text(
              english
                  ? 'This feature will be available after secure authentication and API integration.'
                  : 'Fitur ini tersedia setelah autentikasi aman dan integrasi API diaktifkan.',
              textAlign: TextAlign.center,
              style: const TextStyle(color: muted, height: 1.5),
            ),
            const SizedBox(height: 16),
            const Text('DEMONSTRATION MODE', style: TextStyle(
              color: gold, letterSpacing: 1.5, fontSize: 10,
            )),
          ],
        ),
      ),
    );
  }
}