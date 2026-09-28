import 'package:flutter/material.dart';
// Import theo đường dẫn tương đối (đảm bảo file splash_screen.dart nằm đúng trong lib/screens/)
import 'screens/splash_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Nha Khoa ADR',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      // KHÔNG CÓ CHỮ CONST Ở ĐÂY
      home: SplashScreen(),
    );
  }
}
