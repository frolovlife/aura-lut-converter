# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;<b>한국어</b></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter**는 사진, 영상 및 영화 컬러 그레이딩에 사용되는 룩업 테이블(LUT) 작업을 위한 전용 도구입니다. 사진작가, 영상 제작자, 리터처, 영상 편집자, 컬러리스트, 스트리머 및 콘텐츠 크리에이터를 위해 제작되었습니다.

이 독립형 웹 애플리케이션은 나만의 LUT를 만들기 위한 무손실 기준(Identity) **Hald&nbsp;CLUT**를 생성하고, 사면체 3D 보간(Tetrahedral 3D Interpolation)을 통해 정밀하게 LUT 형식 간 일괄 변환을 수행합니다. 내장된 대화형 전/후(Before&nbsp;/&nbsp;After) 뷰어를 통해 모든 장면에 가장 적합한 LUT를 쉽게 비교하고 선택할 수 있습니다.

**Aura LUT Converter**는 브라우저에서 완전히 로컬로 실행됩니다. 파일이 서버로 업로드되는 일은 전혀 없으며 외부 라이브러리도 일절 사용하지 않습니다.

## 주요 특징

* **Lightroom 및 Photoshop 프리셋 — 모든 편집 프로그램에서 즉시 사용.** 즐겨 쓰는 컬러 프리셋을 DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio 및 카메라 외부 모니터용 범용 3D&nbsp;LUT로 변환하세요.
* **완벽한 개인정보 보호 및 즉각적인 속도.** 모든 작업이 브라우저 내부에서 로컬로 처리됩니다. 원본 이미지, 상용 프리셋, 테스트 프레임이 컴퓨터 밖으로 유출되지 않습니다.
* **내 사진과 테스트 차트에서 실시간 Before&nbsp;/&nbsp;After 비교.** 대화형 분할 커튼을 사용해 그레이딩 결과를 실시간으로 비교하세요. 기준 차트나 직접 불러온 사진에서 피부 톤, 그라데이션의 부드러움, 암부 및 명부 클리핑을 정밀하게 확인할 수 있습니다.
* **손상된 LUT를 걸러내는 스마트 보호 기능.** LUT에 비네팅, 필름 그레인, 샤프닝이 실수로 포함되었거나 아무 변화가 없는 빈(Identity) 테이블인 경우 자동으로 경고를 표시합니다.
* **일괄(배치) 변환.** 수십 개의 파일을 한 번에 끌어다 놓고 여러 형식으로 동시에 변환한 뒤 깔끔하게 정리된 ZIP 아카이브로 다운로드하세요.
* **빠른 키보드 워크플로.** 대기열의 LUT 탐색, 테스트 차트 및 사진 전환, 미리보기 켜기/끄기, 목록에서 파일 제거까지 키보드만으로 신속하게 조작할 수 있습니다.

## 전체 기능 목록

* **기준 레퍼런스(Identity) 생성:**
  * **Level&nbsp;4–16** 지원 무손실 16비트 **Hald CLUT** PNG 템플릿 생성.
  * OBS Studio 및 XSplit용 무손실 16비트 **OBS CLUT** 템플릿(8×8 타일 배열) 생성.
* **형식 가져오기 및 디코딩:**
  * 래스터 **Hald CLUT** 및 **OBS CLUT** 이미지: **PNG**(8/16비트, RGB/RGBA) 및 **TIFF**(8/16비트, RGB/RGBA, 비압축 및 IBM/Macintosh 바이트 순서의 **LZW**, **ZIP/Deflate** 압축 지원).
  * 텍스트 3D&nbsp;LUT: **.CUBE**(모든 정육면체 그리드 크기 및 사용자 지정 입력 신호 범위), **.3DL**(8/10/12/16비트 심도 자동 감지 및 셰이퍼 테이블 지원), **.VLT**(Panasonic VariCam&nbsp;/&nbsp;Lumix).
  * 텍스트 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**(커브를 65³ 3D 큐브로 자동 확장).
* **품질 검사 및 진단:**
  * 헤더, 비트 심도, 색상 모델(CMYK 및 그레이스케일 제외), 정사각형 비율 및 지원 이미지 해상도 검증.
  * 빈(Identity) 테이블, 노이즈 및 그레인, 샤프닝/마이크로 콘트라스트 후광(Halo), 공간적 불균일성(비네팅, 그라데이션, 마스크)에 대한 자동 3D 큐브 진단.
* **일괄 변환 및 패키징:**
  * 드래그 앤 드롭 또는 파일 선택기를 통한 다중 파일 불러오기 및 중복 파일 자동 필터링.
  * 입력 Hald 이미지의 레벨별 필터링 및 불필요한 변환(동일한 형식과 그리드 크기로의 변환) 자동 건너뛰기.
  * 입력과 출력 그리드 크기가 다를 때 최대 색상 정확도를 보장하는 제어점의 사면체 3D 보간.
  * 여러 출력 형식을 선택한 경우 형식별 하위 폴더로 자동 분류하여 단일 ZIP 아카이브로 압축.
* **내보내기(Export):**
  * **.CUBE**&nbsp;— 업계 표준 32비트 부동소수점 형식.
  * **.3DL**&nbsp;— 10비트 셰이퍼 테이블(0–1023)이 포함된 12비트 정수 형식(0–4095).
  * **.VLT**&nbsp;— Panasonic VariCam 및 Lumix 카메라용 12비트 형식(17³ 고정 그리드 및 8.3 파일명 자동 변환).
  * **OBS CLUT**&nbsp;— OBS Studio 및 XSplit용 무손실 16비트 PNG(512×512&nbsp;px, 8×8 타일 배열의 64³ 그리드).
* **대화형 미리보기 및 제어:**
  * 모니터 지원 여부를 자동 감지하는 미리보기 색역 선택(**sRGB**&nbsp;/&nbsp;**Display P3**).
  * 드래그 가능한 분할 커튼을 이용한 실시간 Before&nbsp;/&nbsp;After 비교 및 빠른 보기 모드(분할 보기, LUT만 보기, 원본만 보기).
  * 상세 설명이 내장된 8종의 절차적 테스트 차트 및 중복 감지 기능을 갖춘 최대 10장의 사용자 사진 지원.
  * 실시간 즉시 전환을 지원하는 인터페이스 및 내장 문서의 완벽한 다국어 현지화.
  * LUT 대기열 이동, 항목 삭제, 변환 실행, 테스트 차트/사진 전환, 미리보기 모드 변경을 위한 키보드 단축키.

## 지원 그리드 크기

* **입력 차트 및 테이블:** **Hald CLUT Level&nbsp;4–16**(16³–256³), 모든 정육면체 크기의 텍스트 **3D&nbsp;LUT**, **1D&nbsp;LUT**(256–4,096+ 포인트를 65³으로 자동 확장).
* **출력 테이블:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** 및 **원본과 동일(1:1)**.

## 애플리케이션 실행

항상 최신 버전을 사용할 수 있도록 **GitHub Pages**(**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)**)에서 온라인으로 실행(브라우저 북마크 추가 권장)하는 것을 강력히 권장합니다.

필요한 경우 저장소를 다운로드하여 임의의 HTTP 서버(Python 또는 Node.js 내장 서버 등)를 사용해 로컬에서 실행할 수도 있습니다:

#### 방법 1: Python 3
프로젝트 루트 폴더의 터미널에서 다음 명령을 실행하세요:

```bash
python -m http.server 8080
```

#### 방법 2: Node.js
프로젝트 루트 폴더의 터미널에서 다음 명령을 실행하세요(별도 설치 없이 `npx`가 자동으로 로컬 서버를 실행합니다):

```bash
npx serve -l 8080 .
```

실행 후 최신 브라우저(`Chrome`, `Edge`, `Firefox`, `Safari`)에서 `http://localhost:8080`을 여세요.

> [!WARNING]
> ES 모듈(`type="module"`)에 대한 브라우저 보안 제한으로 인해 디스크에서 `index.html`을 직접 여는 방식(`file://`)으로는 작동하지 않습니다.

---

> [!NOTE]
> 원본 인터페이스와 문서는 러시아어로 작성되었으며, 다른 언어 번역은 AI의 도움을 받아 제작되었습니다. 부정확한 표현을 발견하거나 버그를 제보하려면 GitHub에서 영어 또는 러시아어로 **Issue** 또는 **Pull Request**를 등록해 주세요.

---

**Mozilla Public License 2.0(MPL-2.0)**에 따라 배포됩니다. 자세한 내용은 [LICENSE](LICENSE)를 참조하세요.
