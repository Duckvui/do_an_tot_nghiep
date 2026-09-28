import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Authentication secrets belong in platform secure storage, never preferences.
class TokenStorage {
  static const _storage = FlutterSecureStorage();
  static const _key = 'auth_token';

  static Future<String?> read() async {
    // Discard legacy plaintext tokens; the user signs in again after upgrading.
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key);
    return _storage.read(key: _key);
  }

  static Future<void> write(String token) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key);
    await _storage.write(key: _key, value: token);
  }

  static Future<void> clear() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key);
    await _storage.delete(key: _key);
  }
}
