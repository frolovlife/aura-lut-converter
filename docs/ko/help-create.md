# 처음부터 나만의 LUT 만들기

**Aura LUT Converter**를 사용하면 프로그램 자체에서 LUT 내보내기를 지원하지 않더라도 사진 편집기나 그래픽 프로그램의 색보정을 범용 3D&nbsp;LUT 파일로 변환할 수 있습니다. 편집기가 sRGB 색 공간의 무손실 16비트 이미지만 지원하면 됩니다(예: Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP 등).

## 작동 원리

**Hald CLUT**의 원리는 간단합니다. 프로그램이 수백만 가지 색조가 담긴 정사각형 기준 이미지를 생성합니다. 편집기에서 이 이미지에 원하는 컬러 그레이딩을 적용하면 **Aura LUT Converter**가 각 색상이 어떻게 변했는지 읽어 들여 해당 변환을 3D&nbsp;LUT 파일로 저장합니다.

## 단계별 안내

1. **기준 Hald CLUT 차트를 생성합니다.**
   **Identity Hald CLUT 생성기** 모듈에서 원하는 정밀도 수준을 선택하고 **«PNG 생성 및 저장»**을 클릭합니다.
   * **Level&nbsp;8(64³ / 512×512&nbsp;px)**&nbsp;— 대부분의 사진 및 동영상 작업에 적합한 최적의 표준입니다.
   * **Level&nbsp;12(144³ / 1728×1728&nbsp;px)**&nbsp;— 부드러운 그라데이션 및 시네마 영상(Log)을 위한 고정밀 옵션입니다.
   * **OBS CLUT(64³ / 512×512&nbsp;px)**&nbsp;— OBS Studio 또는 XSplit용 LUT를 만들 때 사용하는 전용 타일형 기준 차트입니다.
2. **기준 차트에 컬러 그레이딩을 적용합니다.**
   다운로드한 PNG 파일을 편집기에서 열고 원하는 색상 및 대비 조정을 적용합니다.
   * 전역 도구만 사용하세요(곡선, 색상 균형, HSL, 채도, 보정).
   * 비네팅, 필름 그레인, 샤프닝, 노이즈 감소 및 로컬 마스크는 반드시 비활성화하세요.
   * 프로그램별 상세 가이드: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) 및 [Affinity&nbsp;Photo](help-affinity.md).
3. **편집된 파일을 무손실로 저장합니다.**
   해상도를 변경하지 않고 **sRGB** 색 공간에서 반드시 **PNG(16비트)** 또는 **TIFF(16비트, 무압축 또는 LZW&nbsp;/ ZIP)**로 내보냅니다.
4. **파일을 원하는 LUT 형식으로 변환합니다.**
   저장한 PNG/TIFF 파일을 **일괄 변환기**로 끌어다 놓고 출력 형식(예: **.CUBE**)과 그리드 크기(대부분의 프로그램과 카메라에는 **33×33×33**)를 선택한 후 **«변환 및 저장»**을 클릭합니다.

> [!TIP]
> 처리된 Hald CLUT 차트를 변환기 대기열에 로드한 직후 목록에서 해당 항목을 클릭하면 저장하기 전에 테스트 차트나 내 사진에서 **LUT 미리보기**로 결과를 미리 확인할 수 있습니다.
