"""월하 스토어 스크린샷을 만든다. 앱 화면 위에 짧은 문구를 얹는다. 다시 돌려도 결과가 같다.

  python3 make_screens.py <원본 폴더> [월하 저장소 경로]

원본: iPhone 6.9인치 시뮬레이터(1320x2868)에서 데모 빌드
(--dart-define=OFFLINE=true --dart-define=DEMO_PEOPLE=8, 서연 1994-05-12 진시)로 찍은 8장.
결과: ko-KR/ios-6.9 (1320x2868), ko-KR/ios-6.5 (1284x2778), ko-KR/screenshots (Play, 1080x1920).
글꼴은 월하 앱과 같은 IBM Plex Sans KR(월하 저장소 assets/google_fonts)이고, Chrome으로 그려 PNG로 찍는다.
문구에는 순위·가격·"무료" 같은 말을 넣지 않는다. 문구는 화면에 실제로 보이는 것만 말한다.
"""
import base64
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1]
APP = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, '../../../../wolha')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

SIZES = [('ios-6.9', 1320, 2868), ('ios-6.5', 1284, 2778), ('screenshots', 1080, 1920)]

# 파일 이름, 큰 문구, 작은 문구. 앞 세 장이 앱 이름(사주·궁합·오늘의 운세)을 그대로 보여 준다.
SCREENS = [
    ('01-day-pillar.png', '나는 어떤\n동물일까요', '태어난 날로 찾은 나의 일주 캐릭터'),
    ('02-today.png', '매일 아침\n오늘의 운세', '연애·재물·직장·건강 점수까지'),
    ('03-people.png', '내 사람들과\n궁합을 한눈에', '가족, 친구, 연인을 동물로 모아요'),
    ('04-pair.png', '오늘 그 사람과\n나는 어떨까요', '둘 사이 점수와 둘의 해설'),
    ('05-year-2027.png', '2027년 신년운세\n열두 달 미리 보기', '운이 들어오는 달을 짚어 드려요'),
    ('06-topics.png', '재회운·이직운\n한 가지를 깊게', '1월부터 12월까지 운이 드는 달'),
    ('07-deep-reading.png', '이번 주 연애운\n날짜까지 짚어요', '운이 드는 날과 쉬어 갈 날'),
    ('08-saju.png', '내 사주 여덟 글자\n쉽게 풀어요', '타고난 기운을 한눈에'),
]

HTML = '''<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: H; src: url(data:font/ttf;base64,{bold}); }}
@font-face {{ font-family: P; src: url(data:font/ttf;base64,{medium}); }}
html, body {{ margin: 0; width: {w}px; height: {h}px; overflow: hidden; background: #F1F3F7; }}
.cap {{ position: absolute; left: {pad}px; right: {pad}px; top: {top}px; }}
h1 {{ margin: 0; font: {h1}px/1.22 H; letter-spacing: -0.02em; color: #1B1F2A; white-space: pre-line; }}
p {{ margin: {gap}px 0 0; font: {p}px/1.4 P; color: #4B5262; }}
.phone {{ position: absolute; left: {px}px; top: {py}px; width: {pw}px; border-radius: {r}px; overflow: hidden;
  border: 2px solid #E4E7EE; box-shadow: 0 24px 60px rgba(27, 31, 42, 0.10); }}
.phone img {{ display: block; width: 100%; }}
</style>
<div class="cap"><h1>{title}</h1><p>{sub}</p></div>
<div class="phone"><img src="file://{img}"></div>
'''


def font(weight):
    with open(os.path.join(APP, f'assets/google_fonts/IBMPlexSansKR-{weight}.ttf'), 'rb') as f:
        return base64.b64encode(f.read()).decode()


def main():
    bold, medium = font('Bold'), font('Medium')
    with tempfile.TemporaryDirectory() as tmp:
        for folder, w, h in SIZES:
            out = os.path.join(HERE, 'ko-KR', folder)
            os.makedirs(out, exist_ok=True)
            k = w / 1080
            pw = round(w * (0.80 if h / w > 2 else 0.796))
            for name, title, sub in SCREENS:
                img = os.path.abspath(os.path.join(SRC, name))
                if folder == 'screenshots':
                    # Play: iOS 상태 막대(시계, 배터리)를 잘라 앱 화면만 남긴다.
                    from PIL import Image
                    img = os.path.join(tmp, name)
                    im = Image.open(os.path.join(SRC, name))
                    im.crop((0, 190, im.width, im.height)).save(img)
                page = os.path.join(tmp, 'page.html')
                with open(page, 'w') as f:
                    f.write(HTML.format(bold=bold, medium=medium, w=w, h=h, title=title, sub=sub,
                                        img=img,
                                        pad=round(96 * k), top=round(h * 0.069), h1=round(84 * k), gap=round(28 * k),
                                        p=round(40 * k), px=(w - pw) // 2, py=round(h * (0.24 if h / w > 2 else 0.271)),
                                        pw=pw, r=round(56 * k)))
                dst = os.path.join(out, name)
                subprocess.run([CHROME, '--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                                '--force-device-scale-factor=1', '--virtual-time-budget=3000', f'--window-size={w},{h}',
                                f'--screenshot={dst}', 'file://' + page], check=True, capture_output=True)
                print(dst)


if __name__ == '__main__':
    main()
