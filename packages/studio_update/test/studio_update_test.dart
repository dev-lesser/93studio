import 'package:flutter_test/flutter_test.dart';
import 'package:studio_update/studio_update.dart';

Map<String, Object?> doc({String latest = '1.2.0', String min = '1.0.0'}) => {
      'schema': 1,
      'apps': {
        'demo': {
          'android': {'latest': latest, 'min': min, 'url': 'https://play.google.com/store/apps/details?id=x'},
        },
      },
    };

void main() {
  test('compareVersions는 자리마다 숫자로 비교한다', () {
    expect(compareVersions('1.10.0', '1.9.9'), 1);
    expect(compareVersions('1.2', '1.2.0'), 0);
    expect(compareVersions('0.4.1+15', '0.4.1'), 0);
    expect(compareVersions('0.4.0', '0.4.1'), -1);
  });

  test('min보다 낮으면 강제', () {
    final d = decide(doc(), app: 'demo', platform: 'android', current: '0.9.0');
    expect(d.kind, UpdateKind.required);
    expect(d.store.toString(), startsWith('https://play.google.com'));
  });

  test('latest보다 낮으면 선택, 같은 latest를 3일 안에 미뤘으면 없음', () {
    final now = DateTime(2027, 1, 10, 12);
    UpdateKind k(String? d) => decide(doc(), app: 'demo', platform: 'android', current: '1.1.0', dismissed: d, now: now).kind;
    expect(k(null), UpdateKind.optional);
    expect(k(dismissRecord('1.2.0', now.subtract(const Duration(days: 2, hours: 23)))), UpdateKind.none);
    expect(k(dismissRecord('1.2.0', now.subtract(const Duration(days: 3)))), UpdateKind.optional);
    expect(k(dismissRecord('1.1.5', now)), UpdateKind.optional);
    expect(k('1.2.0'), UpdateKind.optional);
    expect(decide(doc(), app: 'demo', platform: 'android', current: '1.2.0').kind, UpdateKind.none);
  });

  test('미뤘어도 min 아래면 강제', () {
    final d = decide(doc(min: '1.2.0'), app: 'demo', platform: 'android', current: '1.1.0', dismissed: dismissRecord('1.2.0', DateTime.now()));
    expect(d.kind, UpdateKind.required);
  });

  test('앱·플랫폼이 없거나 모양이 틀리면 없음', () {
    expect(decide(doc(), app: 'other', platform: 'android', current: '0.1.0').kind, UpdateKind.none);
    expect(decide(doc(), app: 'demo', platform: 'ios', current: '0.1.0').kind, UpdateKind.none);
    expect(decide(null, app: 'demo', platform: 'android', current: '0.1.0').kind, UpdateKind.none);
    expect(decide({'apps': 3}, app: 'demo', platform: 'android', current: '0.1.0').kind, UpdateKind.none);
  });
}
