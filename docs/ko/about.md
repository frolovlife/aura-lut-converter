<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter**는 사진, 동영상 및 시네마 영상의 컬러 그레이딩에 사용되는 색상 조회 테이블(LUT) 작업을 위한 애플리케이션입니다. 사진작가, 영상 제작자, 리터처, 편집자, 컬러리스트, 스트리머 및 콘텐츠 크리에이터를 위해 설계되었습니다.

이 독립형 웹 애플리케이션은 나만의 LUT를 제작하기 위한 Identity Hald CLUT 기준 차트를 생성하고, 사면체(Tetrahedral) 3D&nbsp;보간법을 사용하여 LUT 파일을 한 형식에서 다른 형식으로 고정밀 일괄 변환할 수 있습니다. 내장된 대화형 전 / 후(Before / After) 미리보기를 통해 모든 프로젝트에 적합한 LUT를 손쉽게 선택할 수 있습니다.

**Aura LUT Converter**는 파일을 서버에 업로드하지 않고 외부 종속성 없이 브라우저 내에서 완전히 로컬로 실행됩니다.

## 주요 기능

* **Lightroom 및 Photoshop 프리셋을 모든 동영상 편집기에서 사용.** 즐겨 쓰는 컬러 프리셋을 DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio 및 카메라 모니터용 범용 3D&nbsp;LUT로 변환합니다.
* **완벽한 개인정보 보호 및 즉각적인 속도.** 모든 파일은 브라우저에서 직접 처리됩니다. 원본 영상, 상용 프리셋 및 테스트 프레임은 절대 컴퓨터 밖으로 전송되지 않습니다.
* **내 사진 및 테스트 차트에서 실시간 전 / 후 비교 검사.** 슬라이더로 LUT의 작동을 실시간으로 평가하고, 진단 차트나 내 사진에서 피부 톤, 그라데이션의 부드러움, 어두운 영역 및 밝은 영역 클리핑을 확인합니다.
* **결함 있는 LUT에 대한 스마트 보호.** 비네팅, 필름 그레인 또는 샤프닝이 LUT에 실수로 포함되었거나 테이블이 비어 있는(항등) 경우 변환기가 자동으로 경고합니다.
* **일괄 변환.** 수십 개의 파일을 한 번에 끌어다 놓고 여러 형식으로 동시에 변환한 뒤 깔끔하게 정리된 ZIP 아카이브로 다운로드합니다.
* **완벽한 키보드 워크플로.** 단축키를 사용하여 로드된 LUT를 빠르게 탐색하고, 테스트 차트와 사진을 전환하며, 미리보기를 켜고 끄거나 대기열에서 불필요한 파일을 제거할 수 있습니다.

## 전체 기능 목록

* **기준 차트 생성(Identity Hald CLUT):**
  * **Level&nbsp;4–16**용 무손실 16비트 **Hald CLUT** PNG 차트.
  * OBS Studio 및 XSplit용 16비트 **OBS CLUT** 기준 차트(8×8 타일 배열).
* **형식 가져오기 및 디코딩:**
  * 래스터 **Hald CLUT** 및 **OBS CLUT** 차트: **PNG**(8/16비트, RGB/RGBA) 및 **TIFF**(8/16비트, RGB/RGBA, 무압축 또는 IBM 및 Macintosh 바이트 순서의 **LZW** 및 **ZIP/Deflate** 압축).
  * 텍스트 기반 3D&nbsp;LUT: **.CUBE**(모든 정육면체 그리드 크기 및 사용자 지정 신호/입력 범위), **.3DL**(8/10/12/16비트 심도 자동 감지 및 셰이퍼 테이블 지원) 및 **.VLT**(Panasonic VariCam&nbsp;/ Lumix).
  * 텍스트 기반 1D&nbsp;LUT: 커브를 완전한 65³ 3D&nbsp;큐브로 자동 확장하는 **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**.
* **품질 관리 및 진단:**
  * 헤더, 비트 심도, 색상 모델(CMYK 및 회색조 거부), 정사각형 종횡비 및 지원되는 해상도 검증.
  * 빈(항등) 테이블, 노이즈/그레인, 샤프닝/마이크로 대비 및 공간적 불균일성(비네팅, 그라데이션, 마스크)에 대한 3D&nbsp;큐브 자동 분석.
* **일괄 변환 및 패키징:**
  * 중복 파일 자동 필터링 기능이 포함된 드래그 앤 드롭 또는 파일 대화상자를 통한 다중 로드.
  * 입력 Hald 레벨별 필터링 및 불필요한 변환 자동 건너뛰기(동일한 형식과 그리드 크기로 변환 시).
  * 최대 색상 정확도를 위한 노드의 사면체(Tetrahedral) 3D&nbsp;보간(입력과 출력 그리드 크기가 다를 때).
  * 여러 출력 형식을 선택할 때 하위 폴더로 자동 분류되는 단일 ZIP 아카이브로 변환된 파일 패키징.
* **내보내기:**
  * **.CUBE**&nbsp;— 32비트 부동소수점 정밀도의 업계 표준.
  * **.3DL**&nbsp;— 10비트 셰이퍼 테이블(0–1023)이 포함된 12비트 형식(0–4095).
  * **.VLT**&nbsp;— Panasonic VariCam 및 Lumix 카메라용 12비트 형식(고정 17³ 그리드 및 8.3 파일 이름 표준 자동 정규화).
  * **OBS CLUT**&nbsp;— 무손실 16비트 래스터 PNG(512×512&nbsp;px, 8×8 타일 배열의 64³ 그리드).
* **대화형 미리보기 및 제어:**
  * 모니터 지원 자동 감지 기능이 포함된 미리보기 색역 선택(**sRGB**&nbsp;/ **Display P3**).
  * 실시간 전 / 후 비교 슬라이더 및 즉각적인 모드 전환(분할 보기, LUT만 보기, 원본만 보기).
  * 내장 설명이 포함된 8가지 절차적 진단 테스트 차트와 중복 감지 기능을 갖춘 최대 10장의 사용자 사진 지원.
  * 즉시 전환 가능한 인터페이스 및 내장 문서의 전체 현지화.
  * 키보드 탐색: 대기열의 LUT 전환, 항목 제거, 변환 시작, 테스트 차트 및 사진 전환, 표시 모드 제어.

## 지원되는 그리드 크기

* **입력 차트 및 테이블:** **Hald CLUT Level&nbsp;4–16**(16³–256³), 모든 정육면체 크기의 텍스트 기반 **3D&nbsp;LUT** 및 **1D&nbsp;LUT**(65³로 자동 확장되는 256–4,096+ 포인트).
* **출력 테이블:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** 및 **원본과 동일(1:1)**. 자세한 사양 및 선택 권장 사항은 [LUT 형식 및 그리드 크기 참조 가이드](help-formats.md)를 참조하세요.

## 제작자 소개

**Aura LUT Converter**는 러시아의 사진작가, 리터처이자 콘텐츠 크리에이터인 **Alexey Frolov**가 제작했습니다. 이 프로젝트는 상용 소프트웨어 중에서도 LUT 테이블을 변환하고 검사하는 데 가볍고 빠르며 동시에 신뢰할 수 있는 도구가 부족하다는 점에서 출발했습니다.

프로젝트 저장소는 [GitHub](https://github.com/frolovlife/aura-lut-converter)에서 확인할 수 있습니다.

> [!NOTE]
> 원본 인터페이스와 문서는 러시아어로 작성되었습니다. 다른 언어 번역은 AI의 도움을 받아 제작되었습니다. 부정확한 부분을 발견하거나 버그를 제보하려면 GitHub에서 영어 또는 러시아어로 **Issue**나 **Pull Request**를 열어 주세요.

---

![Version](https://img.shields.io/badge/version-{{VERSION}}-blue) ![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
