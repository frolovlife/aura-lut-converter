# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> <b>한국어</b> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**3D/1D LUT 일괄 변환기, 비주얼 LUT 뷰어 및 기준(Identity) Hald CLUT 생성기.**

사진작가, 영상 제작자, 리터처, 컬러리스트 및 스트리머를 위한 무료 독립형 웹 애플리케이션입니다. 서버로 파일을 업로드하거나 회원가입을 할 필요 없이, 외부 라이브러리 의존성 없이 브라우저에서 완전히 로컬로 작동합니다.

## 주요 기능

* **일괄 변환 및 기준 차트 생성.** 사면체(Tetrahedral) 3D 보간법을 사용하여 수십 개의 LUT를 `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP`(프로필), `.ICC`, `.COSTYLEPACK` 및 `OBS CLUT` 형식 간에 변환하고 체계적인 ZIP 아카이브로 묶어 출력합니다. 처음부터 나만의 LUT를 제작할 수 있도록 무손실 16비트 **Hald CLUT**(Levels 4–16) 및 **OBS CLUT** 템플릿을 생성합니다.
* **사진 편집기의 프리셋과 스타일을 모든 영상 편집기용으로 변환.** Lightroom, Camera Raw, Capture One, Photoshop 또는 Affinity Photo의 색보정 결과물을 DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio 및 카메라 모니터용 범용 3D LUT로 변환하거나, 반대로 기존 LUT에서 `.XMP` 색상 프로필과 `.COSTYLEPACK` 스타일을 생성할 수 있습니다.
* **완벽한 LUT 컬렉션 뷰어.** 수십 개의 테이블이 담긴 폴더나 압축 파일을 대기열에 한 번에 불러와 대형 비주얼 모니터에서 방향키로 빠르게 탐색하세요. 적용 전 / 후 비교, 9가지 캘리브레이션 차트 또는 사용자 사진에서의 색상 확인, LUT 강도(`0–100%`) 조절 및 비교 스냅샷 저장을 지원합니다.
* **손상된 LUT에 대한 스마트 보호 기능.** 변환기가 모든 파일을 자동으로 검사하여 빈(Identity) 테이블, 노이즈 및 그레인, 샤프닝 아티팩트, 커브 단절, 비네팅과 같은 공간적 효과를 감지해 알려줍니다.
* **완벽한 개인정보 보호와 즉각적인 속도.** 모든 파일은 브라우저 메모리 내에서 로컬로 디코딩 및 처리됩니다. 원본 파일, 상업용 프리셋 및 테스트 사진이 컴퓨터 외부로 전송되는 일은 전혀 없습니다.
* **유연한 설정 및 20개 인터페이스 언어.** **sRGB** 및 **Display P3** 색 공간 지원, 브라우저 내 설정 및 업로드 사진 선택적 저장, 단계별 가이드가 포함된 내장 도움말을 제공합니다.

## 지원 형식

* **모든 개방형 최신 3D LUT 및 1D LUT 형식.** 일반적인 텍스트 및 바이너리 형식의 3D·1D 테이블(`.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` 및 다양한 1D 형식 포함)을 읽고 변환합니다.
* **`.XMP` 파일.** 내장 3D 테이블이 포함된 Adobe Lightroom 및 Camera Raw용 크리에이티브 프로필의 가져오기 및 내보내기를 지원합니다. 노출, 톤 커브, 색상 슬라이더 등 보정 매개변수로만 구성된 일반 현상 프리셋은 직접 **지원되지 않습니다**. 이러한 프리셋을 LUT로 변환하려면 기준 **Hald CLUT** 이미지에 프리셋을 적용한 뒤 결과 이미지를 변환기에 불러오세요(자세한 안내는 앱 내부 도움말에 있습니다).

## 애플리케이션 실행

모든 최신 업데이트와 새로운 기능을 항상 사용할 수 있도록 **GitHub Pages**(**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**)에서 온라인으로 실행하는 것을 강력히 권장합니다(브라우저 북마크에 추가해 두세요).

로컬에서 실행하는 경우(업데이트 확인 기능은 작동하지 않음) 빌드 과정이나 의존성 설치가 필요하지 않습니다. 앱 루트 폴더에서 임의의 정적 HTTP 서버만 실행하면 됩니다:

#### 옵션 1: Python 3
앱 루트 폴더의 터미널에서 실행:

```bash
python -m http.server 8080
```

#### 옵션 2: Node.js
앱 루트 폴더의 터미널에서 실행(패키지 설치 불필요 — `npx`가 자동으로 로컬 서버를 실행합니다):

```bash
npx serve -l 8080 .
```

실행 후 최신 브라우저(`Chrome`, `Edge`, `Firefox`, `Safari`)에서 `http://localhost:8080`을 여세요. 폴더 드래그 앤 드롭과 최상의 Canvas 성능을 위해 Chromium 기반 브라우저 사용을 권장합니다.

> [!WARNING]
> ES 모듈(`type="module"`)에 대한 브라우저 보안 제한으로 인해 디스크에서 `index.html`을 직접 열면(`file:///`) 작동하지 않습니다.

## 키보드 단축키

앱 상단 헤더의 **«키보드 단축키»** 항목에 마우스를 올리면 사용 중인 OS(Windows/Linux 또는 macOS)에 맞는 전체 단축키 안내를 볼 수 있습니다. 주요 단축키:

| 키 | 동작 |
| :--- | :--- |
| `↑` / `↓` | 대기열에서 이전 / 다음 LUT 이동 |
| `Delete` / `Backspace` | 선택한 파일을 대기열에서 제거 |
| `Ctrl/Cmd + A` | 대기열의 모든 파일 선택 |
| `Ctrl/Cmd + Enter` | 변환 시작 |
| `←` / `→` | 이전 / 다음 테스트 차트 또는 사진 전환 |
| `1` / `2` / `3` | 모니터 모드: 분할 보기 / LUT만 보기 / 원본 |
| `0` | 비주얼 모니터 켜기 / 끄기 |
| `Ctrl/Cmd + S` | 스냅샷 저장 |
| `Ctrl/Cmd + Shift + S` | 다른 형식으로 스냅샷 저장 |
| `H` 또는 `?` | 내장 도움말 열기 |
| `Esc` | 열린 창 또는 메뉴 닫기 |

## 프로젝트 구조

```text
┌── index.html                  # 인터페이스 골격
├── assets/                     # 스타일, 로고 및 로컬 글꼴
├── js/
│   ├── app.js                  # 초기화 및 모듈 조율
│   ├── core/                   # 핵심 구성 요소
│   ├── codecs/                 # 형식 파서 및 생성기
│   └── ui/                     # UI 구성 요소 및 모달 창
├── locales/                    # 번역 사전(20개 언어)
└── docs/                       # 내장 도움말 및 버전 기록
```

---

> [!NOTE]
> 원본 인터페이스와 문서는 러시아어로 작성되었습니다. 다른 언어로의 번역은 AI의 도움을 받아 제작되었습니다. 부정확한 부분을 발견했거나 버그를 제보하려면 GitHub에서 영어 또는 러시아어로 **Issue** 또는 **Pull Request**를 열어 주세요.

이 프로젝트가 도움이 되었다면 GitHub에서 별표(Star)를 눌러 다른 사람들도 쉽게 찾을 수 있도록 도와주세요 ⭐

자유 라이선스 **Mozilla Public License 2.0 (MPL-2.0)**에 따라 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

<p align="center">
  당신의 삶에 색을 입히세요!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Aura LUT Converter 열기 →</a></strong>
</p>

---

*이 프로젝트는 Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio 등과 제휴, 연관, 승인, 보증되거나 어떠한 방식으로도 공식적으로 연결되어 있지 않습니다. 모든 제품명, 회사명 및 로고는 해당 소유자의 상표™ 또는 등록상표®입니다.*
