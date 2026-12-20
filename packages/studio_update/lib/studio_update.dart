/// 93studio 앱 공용 업데이트 안내.
///
/// 앱이 넘긴 주소의 app-versions.json을 읽어 지금 버전이 `min`보다 낮으면
/// 닫을 수 없는 안내를, `latest`보다 낮으면 "나중에"가 있는 안내를 OS 팝업
/// (Android AlertDialog, iOS UIAlertController)으로 띄우고 스토어로 보낸다.
/// 네트워크나 데이터에 문제가 있으면 아무것도 하지 않는다.
library;

import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

enum UpdateKind { none, optional, required }

class UpdateDecision {
  const UpdateDecision(this.kind, {this.latest = '', this.store});

  static const UpdateDecision none = UpdateDecision(UpdateKind.none);

  final UpdateKind kind;
  final String latest;
  final Uri? store;
}

/// 점으로 나눈 숫자끼리 비교한다. `+` 또는 `-` 뒤는 버린다. 빈 자리는 0이다.
int compareVersions(String a, String b) {
  List<int> parts(String v) => v
      .split(RegExp(r'[+-]'))
      .first
      .split('.')
      .map((p) => int.tryParse(p.trim()) ?? 0)
      .toList();
  final x = parts(a), y = parts(b);
  for (var i = 0; i < (x.length > y.length ? x.length : y.length); i++) {
    final d = (i < x.length ? x[i] : 0) - (i < y.length ? y[i] : 0);
    if (d != 0) return d.sign;
  }
  return 0;
}

/// 나중에를 누른 뒤 다시 묻기까지 기다리는 시간.
const remindAfter = Duration(days: 3);

/// 나중에를 누른 기록. `버전@밀리초` 모양으로 저장한다.
String dismissRecord(String version, DateTime at) => '$version@${at.millisecondsSinceEpoch}';

bool _snoozed(String? record, String latest, DateTime now) {
  if (record == null) return false;
  final at = record.lastIndexOf('@');
  if (at < 0 || record.substring(0, at) != latest) return false;
  final ms = int.tryParse(record.substring(at + 1));
  if (ms == null) return false;
  return now.difference(DateTime.fromMillisecondsSinceEpoch(ms)) < remindAfter;
}

/// app-versions.json을 풀어 무엇을 띄울지 정한다. 모양이 틀리면 [UpdateDecision.none].
/// [dismissed]는 [dismissRecord]로 남긴 값이다. 같은 latest를 [remindAfter] 안에 미뤘으면 묻지 않는다.
UpdateDecision decide(
  Object? json, {
  required String app,
  required String platform,
  required String current,
  String? dismissed,
  DateTime? now,
}) {
  if (json is! Map) return UpdateDecision.none;
  final apps = json['apps'];
  if (apps is! Map) return UpdateDecision.none;
  final entry = apps[app];
  if (entry is! Map) return UpdateDecision.none;
  final p = entry[platform];
  if (p is! Map) return UpdateDecision.none;
  final latest = p['latest'], min = p['min'], url = p['url'];
  if (latest is! String || url is! String) return UpdateDecision.none;
  final store = Uri.tryParse(url);
  if (store == null || !store.hasScheme) return UpdateDecision.none;
  if (min is String && compareVersions(current, min) < 0) {
    return UpdateDecision(UpdateKind.required, latest: latest, store: store);
  }
  if (compareVersions(current, latest) < 0 && !_snoozed(dismissed, latest, now ?? DateTime.now())) {
    return UpdateDecision(UpdateKind.optional, latest: latest, store: store);
  }
  return UpdateDecision.none;
}

/// 안내 문구(en, ko, ja).
class UpdateTexts {
  const UpdateTexts({
    required this.optionalTitle,
    required this.optionalBody,
    required this.requiredTitle,
    required this.requiredBody,
    required this.later,
    required this.update,
  });

  final String optionalTitle, optionalBody, requiredTitle, requiredBody, later, update;

  static const en = UpdateTexts(
    optionalTitle: 'A new version is available',
    optionalBody: 'Update to get the latest improvements.',
    requiredTitle: 'Update required',
    requiredBody: 'This version is no longer supported. Please update to keep using the app.',
    later: 'Later',
    update: 'Update',
  );
  static const ko = UpdateTexts(
    optionalTitle: '새 버전이 나왔어요',
    optionalBody: '업데이트하고 더 나아진 기능을 써 보세요.',
    requiredTitle: '업데이트가 필요해요',
    requiredBody: '이 버전은 더 이상 지원하지 않아요. 업데이트한 뒤 이용해 주세요.',
    later: '나중에',
    update: '업데이트',
  );
  static const ja = UpdateTexts(
    optionalTitle: '新しいバージョンがあります',
    optionalBody: 'アップデートすると、最新の機能をご利用いただけます。',
    requiredTitle: 'アップデートが必要です',
    requiredBody: 'このバージョンはご利用いただけなくなりました。アップデートしてください。',
    later: 'あとで',
    update: 'アップデート',
  );

  /// 기기 언어가 [supported]에 있으면 그 언어, 없으면 [supported]의 첫 언어.
  static UpdateTexts pick(String deviceLanguage, List<String> supported) {
    final lang = supported.contains(deviceLanguage) ? deviceLanguage : supported.first;
    return switch (lang) {
      'ko' => ko,
      'ja' => ja,
      _ => en,
    };
  }
}

const MethodChannel _channel = MethodChannel('studio_update');

/// 앱이 켜질 때 한 번 부른다(`runApp` 다음). Android, iOS가 아니면 아무것도 하지 않는다.
///
/// 설정은 앱의 [configAsset] 파일에 둔다(코드에 두지 않는다).
/// `{"app": "wolha", "url": "https://.../app-versions.json", "languages": ["ko"]}`
/// `app`은 app-versions.json의 앱 이름, `languages`는 앱 화면 언어(첫 값이 기본).
Future<void> checkForUpdate({
  String configAsset = 'assets/update.json',
  Duration delay = const Duration(seconds: 1),
  UpdateTexts? texts,
}) async {
  if (kIsWeb || !(Platform.isAndroid || Platform.isIOS)) return;
  try {
    final config = jsonDecode(await rootBundle.loadString(configAsset));
    if (config is! Map || config['app'] is! String || config['url'] is! String) return;
    final String app = config['app'], url = config['url'];
    final languages = [for (final l in config['languages'] ?? const ['en']) '$l'];
    if (languages.isEmpty) languages.add('en');
    final json = await _fetch(url);
    final current = await _channel.invokeMethod<String>('version') ?? '';
    final decision = decide(
      json,
      app: app,
      platform: Platform.isIOS ? 'ios' : 'android',
      current: current,
      dismissed: await _channel.invokeMethod<String>('getDismissed'),
    );
    if (decision.kind == UpdateKind.none) return;
    await Future<void>.delayed(delay);
    final t = texts ?? UpdateTexts.pick(PlatformDispatcher.instance.locale.languageCode, languages);
    final store = decision.store.toString();
    if (decision.kind == UpdateKind.required) {
      // 스토어에 다녀와도 다시 막는다.
      while (true) {
        final i = await _alert(t.requiredTitle, t.requiredBody, t.update, null);
        if (i == 1) await _channel.invokeMethod<bool>('open', {'url': store});
        if (i < 0) return;
      }
    }
    final i = await _alert(t.optionalTitle, t.optionalBody, t.update, t.later);
    if (i == 1) {
      await _channel.invokeMethod<bool>('open', {'url': store});
    } else {
      await _channel.invokeMethod<void>('setDismissed', {'version': dismissRecord(decision.latest, DateTime.now())});
    }
  } catch (e) {
    debugPrint('studio_update: $e');
  }
}

Future<int> _alert(String title, String message, String update, String? later) async =>
    await _channel.invokeMethod<int>('alert', {
      'title': title,
      'message': message,
      'update': update,
      'later': later,
    }) ??
    -1;

Future<Object?> _fetch(String url) async {
  final client = HttpClient()..connectionTimeout = const Duration(seconds: 5);
  try {
    final req = await client.getUrl(Uri.parse(url)).timeout(const Duration(seconds: 5));
    final res = await req.close().timeout(const Duration(seconds: 5));
    if (res.statusCode != 200) return null;
    final body = await res.transform(utf8.decoder).join().timeout(const Duration(seconds: 5));
    return jsonDecode(body);
  } finally {
    client.close(force: true);
  }
}
