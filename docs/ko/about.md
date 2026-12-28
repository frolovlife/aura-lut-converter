<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter**는 3D/1D LUT 일괄 변환기, 비주얼 LUT 컬렉션 뷰어 및 기준(Identity) Hald CLUT 생성기입니다. 사진작가, 영상 제작자, 리터처, 영상 편집자, 컬러리스트, 스트리머 및 콘텐츠 크리에이터를 위해 제작되었습니다.

애플리케이션은 브라우저에서 완전히 로컬로 작동하며 서버로 파일을 업로드하거나 회원가입을 할 필요 없이 외부 라이브러리 의존성 없이 실행됩니다. 모든 연산은 고정밀 사면체(Tetrahedral) 3D 보간법을 사용하여 사용자의 기기에서 직접 수행됩니다.


## 주요 기능

* **일괄 변환 및 기준 차트 생성.** 수십 개의 LUT를 **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP**(프로필), **.ICC**, **.COSTYLEPACK** 및 **OBS CLUT** 형식 간에 변환하고 결과를 체계적인 ZIP 아카이브로 묶어 출력합니다. 처음부터 나만의 LUT를 제작할 수 있도록 무손실 16비트 **Hald CLUT**(Levels 4–16) 및 **OBS CLUT** 템플릿을 생성합니다.
* **사진 편집기의 프리셋과 스타일을 모든 영상 편집기용으로 변환.** Lightroom, Camera Raw, Capture One, Photoshop 또는 Affinity Photo의 색보정 결과물을 DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio 및 카메라 모니터용 범용 3D LUT로 변환하거나, 반대로 기존 LUT에서 **.XMP** 색상 프로필과 **.COSTYLEPACK** 스타일을 생성할 수 있습니다.
* **완벽한 비주얼 LUT 뷰어.** 수십 개의 테이블이 담긴 폴더나 압축 파일을 대기열에 한 번에 불러와 대형 비주얼 모니터에서 방향키로 빠르게 탐색하세요. 적용 전 / 후 비교, 9가지 캘리브레이션 차트 또는 사용자 사진에서의 색상 확인, LUT 강도(0–100%) 조절 및 비교 스냅샷 저장을 지원합니다.
* **손상된 LUT에 대한 스마트 보호 기능.** 변환기가 모든 파일을 자동으로 검사하여 빈(Identity) 테이블, 노이즈 및 그레인, 샤프닝 아티팩트, 커브 단절, 비네팅과 같은 공간적 효과를 감지해 알려줍니다.
* **완벽한 개인정보 보호와 즉각적인 속도.** 원본 파일, 상업용 프리셋 및 테스트 사진이 컴퓨터 외부로 전송되는 일은 전혀 없습니다. **sRGB** 및 **Display P3** 색 공간 지원과 함께 브라우저 내 설정 및 업로드 사진 선택적 저장을 지원합니다.
* **편리한 키보드 제어 및 20개 언어.** 즉시 전환 가능한 인터페이스 및 문서의 완벽한 현지화와 불필요한 클릭을 줄여주는 빠른 키보드 단축키를 제공합니다.

자세한 기술 사양, 형식 설명 및 그리드 밀도 선택 가이드는 [기술 사양 및 형식 참조](help-specs.md)에서 확인하세요.

## 버전 기록

전체 변경 내역은 [버전 기록](changelog.md) 페이지에서 확인하실 수 있습니다.

## 제작자 소개

**Aura LUT Converter**는 러시아의 사진작가, 리터처이자 콘텐츠 크리에이터인 **Alexey Frolov**가 제작했습니다. 이 프로젝트는 상용 소프트웨어 중에서도 LUT 테이블을 변환하고 검사하는 데 가볍고 빠르며 동시에 신뢰할 수 있는 도구가 부족하다는 점에서 출발했습니다.

프로젝트 저장소는 [GitHub](https://github.com/frolovlife/aura-lut-converter)에서 확인할 수 있습니다.

> [!NOTE]
> 원본 인터페이스와 문서는 러시아어로 작성되었습니다. 다른 언어 번역은 AI의 도움을 받아 제작되었습니다. 부정확한 부분을 발견하거나 버그를 제보하려면 GitHub에서 영어 또는 러시아어로 **Issue**나 **Pull Request**를 열어 주세요.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*이 프로젝트는 Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio 등과 제휴, 연관, 승인, 보증되거나 어떠한 방식으로도 공식적으로 연결되어 있지 않습니다. 모든 제품명, 회사명 및 로고는 해당 소유자의 상표™ 또는 등록상표®입니다.*
