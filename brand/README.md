# 93studio 브랜드 파일

마크는 9와 3을 이은 합자 하나다. 원과 직선으로 짠 같은 굵기의 선이다. 로고와 BI에 같은 마크를 쓴다.

| 폴더 | 파일 | 쓰는 곳 |
| --- | --- | --- |
| `trademark/` | 흑백 로고(마크+글자), 흑백 심볼 | 상표 출원. 출원 견본은 `93studio-logo-mono.jpg` |
| `logo/` | 세로 로고(`logo-v`), 가로 로고(`logo-h`), 각각 어두운 배경용, 심볼, 흰 심볼 | 사이트 머리는 가로, 문서·스토어는 세로 |
| `icon/` | `favicon.ico`, `favicon.svg`, 1024·512·180px | 파비콘, 프로필, 애플 터치 아이콘(180) |

- 색: 잉크 `#191f28`과 흰색. 브랜드 색은 아직 정하지 않았다.
- 시안과 생성 스크립트는 `_drafts/`에 있고 저장소에 넣지 않는다.
- SVG는 `tools/make_logo.py`가 만든다. 글자는 Pretendard Bold 윤곽선이고, 사이트의 `site/src/Logo.tsx`도 같이 만든다.

```bash
python3 -m venv /tmp/ft && /tmp/ft/bin/pip install fonttools
/tmp/ft/bin/python brand/tools/make_logo.py ../mimamo/assets/fonts/Pretendard-Bold.otf .
```

PNG와 JPG는 SVG를 `rsvg-convert`로 바꿔 만든다.
