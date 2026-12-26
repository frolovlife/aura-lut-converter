# Capture One 스타일 및 조정으로 LUT 만들기

**Capture&nbsp;One**은 뛰어난 색상 엔진과 유연한 색상 편집기(*Color Editor*)로 잘 알려져 있지만 **.CUBE**로 직접 내보내는 기능은 없습니다. **Hald CLUT**를 사용하면 Capture One의 스타일과 컬러 그레이딩을 완전한 3D&nbsp;LUT 파일로 전송할 수 있습니다.

> [!NOTE]
> **Aura LUT Converter**는 **.COSTYLEPACK** 스타일 팩과 **.ICC** / **.ICM** 색상 프로필의 직접 가져오기를 지원합니다. 이미 준비된 스타일이나 프로필 파일이 있다면 변환기로 끌어다 놓기만 하면 됩니다. 아래 안내서는 작업 중인 Capture One 프로젝트에서 수동 색보정이나 설정 조합을 직접 LUT로 변환하고자 할 때 유용합니다.

> [!IMPORTANT]
> **Capture&nbsp;One 색상 엔진의 특징:** Lightroom과 마찬가지로 Capture One의 RAW 파일은 **카메라의 입력 ICC 프로필**과 기본 톤 곡선(*Film Standard*, *Film Extra Shadow* 등)을 사용하는 반면, Hald CLUT 테이블이 포함된 가져온 PNG 파일은 완성된 sRGB 이미지로 처리됩니다. 또한 Capture One은 활성 처리 레시피(**Proof Profile**)를 기준으로 미리보기를 구성하므로 작업을 시작하기 전에 반드시 **sRGB** 프로필 미리보기를 활성화해야 합니다.

## 1. 완벽하게 전송되는 항목(안심하고 사용)

이 도구들은 인접 영역을 분석하지 않고 픽셀 단위로만 작동하며 최대 정밀도로 Hald CLUT에 기록됩니다.
* **White Balance(화이트 밸런스)**&nbsp;— *Kelvin* 및 *Tint* 슬라이더(PNG 파일에서는 색상 균형의 선형 이동으로 작동).
* **Exposure, Brightness, Saturation(노출, 밝기, 채도)**&nbsp;— 밝기와 채도의 전역 변경.
* **Levels(레벨)**&nbsp;— 전체 *RGB* 채널과 개별 채널(*Red*, *Green*, *Blue*) 레벨 모두 포함.
* **Curve(곡선: RGB 및 Luma)**&nbsp;— 채도를 함께 높이는 기존 *RGB 곡선*과 색조를 왜곡하지 않고 밝기만 변경하는 고유한 **Luma 곡선** 모두 전송됩니다.
* **Color Editor(색상 편집기: Basic, Advanced, Skin Tone)**&nbsp;— Capture One의 핵심 도구로, *Hue*, *Saturation*, *Lightness* 이동과 피부 톤 균일화(*Uniformity*)가 거의 손실 없이 LUT로 전송됩니다.
* **Color Balance(색상 균형)**&nbsp;— *Shadow*, *Midtone*, *Highlight* 및 전체 *Master*용 색상환과 밝기 슬라이더.
* **Black&nbsp;&amp;&nbsp;White(흑백)**&nbsp;— 단색 변환 및 색상 채널 혼합기.

## 2. 왜곡이 발생할 수 있는 항목(대체 후 0으로 초기화 권장)

이 도구들은 적응형 알고리즘을 사용하며 입력 프로필에 의존합니다.
* **Contrast(대비)**&nbsp;— 기본 프로필에 따라 달라지는 비선형 S곡선을 사용합니다.
  *대체 방법:* 0으로 초기화하고 **Curve**(*RGB* 또는 *Luma*)에서 대비를 만듭니다.
* **High Dynamic Range(HDR: Highlight, Shadow, White, Black)**&nbsp;— Capture One에서는 인접 픽셀을 고려하여 로컬로 작동합니다. LUT에서는 거친 곡선으로 변해 이미지를 평면적으로 만듭니다.
  *대체 방법:* 4개의 슬라이더를 모두 0으로 초기화하고 **Curve** 또는 **Levels**에서 양 끝단을 부드럽게 구부립니다.
* **Base Characteristics(기본 특성: ICC Profile 및 Curve)**&nbsp;— RAW 프레임에서는 *Film Standard* 곡선이 이미 눈에 띄는 기본 대비를 추가하지만 PNG 테이블에서는 선형 sRGB 프로필이 사용됩니다. 스타일이 *Film Standard*용으로 제작된 경우 Hald CLUT에 스타일을 적용한 후 **Curve**에서 약한 S곡선을 추가하세요.

## 3. 전송되지 않거나 LUT를 손상시키는 항목(반드시 비활성화)

공간 필터와 텍스처 효과는 Hald CLUT 테이블에 적용될 때 색상 아티팩트와 노이즈를 생성합니다.
* **Clarity 및 Structure(부분 대비 및 구조)**&nbsp;— 어떤 방식(*Natural*, *Punch*, *Neutral*, *Classic*)이든 **0**으로 끕니다.
* **Dehaze(디헤이즈)**&nbsp;— **0**으로 끕니다.
* **Sharpening 및 Noise Reduction(선명하게 및 노이즈 감소)**&nbsp;— *Details* 도구에서 **0**으로 설정합니다.
* **Film Grain(필름 그레인)**&nbsp;— 끕니다(*Impact*를 **0**으로 설정).
* **Vignetting 및 Lens Correction(비네팅 및 렌즈 교정)**&nbsp;— 비네팅, 왜곡 및 색수차를 끕니다.
* **Layers(마스크가 있는 레이어)**&nbsp;— 마스크, 그라데이션 및 광도 마스크가 있는 모든 조정 레이어를 삭제합니다.
* **Color Editor의 선택 마스크**&nbsp;— 내보내기 전에 **View Selected Color Range** 옵션의 체크가 해제되어 있는지 확인하세요(그렇지 않으면 선택한 색상만 강조된 흑백 상태로 테이블이 내보내집니다!).

## Capture One에서 단계별 Hald 내보내기 절차

1. **Aura LUT Converter**에서 기준 차트를 생성합니다(**Identity Hald CLUT**&nbsp;— 이상적으로는 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 또는 방송용 LUT를 만드는 경우 **OBS CLUT**).
2. 파일을 **Capture&nbsp;One** 카탈로그 또는 세션으로 가져오고 sRGB 프로필 미리보기를 활성화합니다: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. 원하는 스타일이나 조정을 적용한 다음 금지된 도구(**Contrast**, **HDR**(*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting**)를 모두 0으로 초기화하고 마스크가 있는 모든 레이어를 삭제합니다.
4. 색상과 대비의 미세 조정에는 **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** 및 **Color Balance**만 사용합니다.
5. 엄격한 매개변수로 내보내기 레시피(**Export / Process Recipe**)를 구성합니다.
   * **Format:** **PNG** 또는 **TIFF**(무압축 또는 **ZIP / LZW**).
   * **Bit Depth:** **16비트**(*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%**(출력 파일 크기가 정확히 512×512&nbsp;px로 유지되어야 함).
   * **Adjustments / Sharpening:** **No Output Sharpening**(출력 선명하게 완전 비활성화).
6. 내보낸 파일을 **변환기**의 **«일괄 변환기»** 모듈에 추가하여 **.CUBE**(권장 그리드 **33×33×33**) 또는 원하는 다른 형식으로 변환합니다.

> [!TIP]
> **내보내기 전 편리한 스타일 미세 조정:** Lightroom과 마찬가지로 Hald CLUT의 알록달록한 사각형 위에서 스타일을 맞추기는 불편합니다. **sRGB의 16비트 PNG 또는 TIFF** 형식 대조 사진을 Capture&nbsp;One으로 가져와 비교 모드(**Before / After**, <kbd>Y</kbd> 키)를 켜고, 해당 프레임에서 곡선과 *Color Editor*를 원본 RAW 스타일과 일치하도록 조정한 뒤 **Copy Adjustments**(<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>)와 **Apply Adjustments**(<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>)를 통해 기준 Hald CLUT 차트로 설정을 전송하세요.
