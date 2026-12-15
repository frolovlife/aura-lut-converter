# Lightroom Classic 및 Camera Raw 프리셋으로 LUT 만들기

Hald CLUT를 사용하여 프리셋을 3D&nbsp;LUT로 변환할 때 Lightroom Classic의 도구를 활용하는 종합 가이드입니다. 모든 설정은 LUT 테이블의 수학적 연산이 얼마나 정확하게 재현할 수 있는지에 따라 세 그룹으로 나뉩니다.

> [!IMPORTANT]
> **RAW와 PNG/TIFF의 차이:** Lightroom Classic과 Adobe Camera Raw는 **RAW 파일**과 래스터 이미지(**JPEG, PNG, TIFF**)에 서로 다른 색상 엔진 수학을 적용합니다. Hald CLUT 기준 테이블(PNG)을 가져올 때는 카메라 프로필(예: *Adobe Color*, *Camera Vivid* 또는 타사 DCP 프로필)을 사용할 수 없으며, 화이트 밸런스가 켈빈(Kelvin) 단위에서 `-100…+100` 상대 눈금으로 재계산됩니다. 이러한 Lightroom 자체의 기술적 특성으로 인해 많은 RAW 프리셋이 100% 정확도로 LUT에 자동 전송되지 않으며 내보내기 전에 약간의 수동 미세 조정이 필요합니다.

## 1. 완벽하게 전송되는 항목(안심하고 사용)

이 도구들은 인접 픽셀에 의존하지 않고 픽셀 단위로만 작동하여 특정 지점의 색상과 밝기를 변경합니다. 최대 정밀도로 LUT에 기록됩니다.
* **White Balance(색온도 및 색조&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— 색상 균형의 선형 이동(켈빈 변환 특성 고려, 아래 참조).
* **Exposure(노출)**&nbsp;— 전체 밝기의 선형 변화.
* **Saturation(채도)**&nbsp;— 모든 색상의 채도를 균일하게 변경.
* **Tone Curve(톤 곡선)**&nbsp;— 전체 매개변수/포인트 곡선(RGB)과 개별 채널 곡선(Red, Green, Blue) 모두 포함. *어두운 영역 및 밝은 영역 슬라이더를 대체하는 최고의 도구입니다.*
* **HSL&nbsp;/ Color Mixer(색상 혼합기)**&nbsp;— 모든 탭: Hue(색조), Saturation(채도), Luminance(광도).
* **Color Grading(컬러 그레이딩&nbsp;/ 색조 분할)**&nbsp;— Shadows, Midtones, Highlights용 색상환과 Blending 및 Balance 슬라이더.
* **Calibration(보정)**&nbsp;— 맨 아래의 모든 슬라이더(Shadows Tint, Red/Green/Blue Primary Hue 및 Saturation). 매우 정확하게 전송되며 대부분의 작가 프리셋에서 핵심적인 역할을 합니다(최신 처리 버전 **Process Version&nbsp;5/6**가 선택되어 있는지 확인하세요).
* **Black&nbsp;&amp;&nbsp;White(흑백 혼합기)**&nbsp;— 흑백 변환 및 흑백 상태에서 개별 색상의 밝기 조절.

## 2. 왜곡이 발생할 수 있는 항목(대체 후 0으로 초기화 권장)

이 도구들은 적응형 또는 비선형 알고리즘을 사용합니다. LUT 그리드에 기록될 때 유연성을 잃고 실제 사진에서 왜곡을 일으킬 수 있습니다.
* **Contrast(대비)**&nbsp;— 가시 다이내믹 레인지를 벗어나는 적응형 곡선을 사용합니다.
  *대체 방법:* **Tone Curve**에서 하단과 상단을 부드럽게 구부립니다.
* **Vibrance(생동감)**&nbsp;— 피부 톤을 보호하지만 LUT에서는 이 보호 기능이 단순화되어 얼굴이 지나치게 주황색으로 변할 수 있습니다.
  *대체 방법:* 0으로 초기화하고 **HSL**에서 개별 색상의 채도를 높입니다.
* **Highlights 및 Shadows(밝은 영역 및 어두운 영역)**&nbsp;— Lightroom에서는 디테일을 보존하기 위해 인접 영역의 밝기를 고려하여 로컬로 작동합니다. LUT에서는 거친 곡선처럼 작동해 이미지를 평면적으로 만듭니다.
  *대체 방법:* **Tone Curve**에서 하단과 상단을 부드럽게 다듬습니다.
* **Whites 및 Blacks(흰색 계열 및 검정 계열)**&nbsp;— 밝기 클리핑 방식으로 작동하여 LUT로 변환할 때 양 끝단의 대비를 과장하거나 뭉개는 경우가 많습니다.
  *대체 방법:* **Tone Curve**에서 양 끝점을 이동합니다.
* **Profile(맨 위의 카메라 프로필)**&nbsp;— 사용자 지정 프로필이나 카메라 프로필(*Camera Standard*, *Vivid* 등)에는 PNG Hald CLUT 테이블에 적용되지 않는 숨겨진 LUT와 곡선이 포함되어 있습니다. 프리셋이 중립 기본 프로필(**Adobe Standard**&nbsp;/ **Color**)을 사용하면 문제가 없지만, 카메라 프로필을 사용하는 경우 PNG로 전송할 때 대비와 색조가 달라질 수 있습니다.
* **켈빈 단위의 Temp 및 Tint(RAW 화이트 밸런스)**&nbsp;— 프리셋이 화이트 밸런스를 절대 켈빈 값(예: *As&nbsp;Shot* 또는 5500&nbsp;K)으로 저장한 경우, PNG에 적용할 때 `-100…+100` 눈금의 **Temp** 슬라이더가 RAW와 다르게 이동할 수 있습니다. Hald 테이블의 색온도가 기준 사진과 일치하는지 항상 눈으로 확인하세요.

## 3. 전송되지 않거나 LUT를 손상시키는 항목(반드시 비활성화)

이 도구들은 인접 픽셀이나 프레임 기하학을 분석하거나 텍스처를 입힙니다. Hald 테이블의 부드러운 그라데이션에 디지털 아티팩트와 불필요한 색 얼룩을 만듭니다.
* **Texture(텍스처)**&nbsp;— 로컬 마이크로 대비(**0**으로 초기화).
* **Clarity(부분 대비)**&nbsp;— 중간 톤의 로컬 대비(**0**으로 초기화).
* **Dehaze(디헤이즈)**&nbsp;— 깊이 및 대비의 공간 분석(**0**으로 초기화).
* **Sharpening(선명하게) 및 Noise Reduction(노이즈 감소)**&nbsp;— Detail 탭에서 모두 **0**으로 초기화.
* **Vignetting(비네팅)**&nbsp;— Lens Corrections 및 Effects 탭에서 **0**으로 초기화.
* **Grain(그레인)**&nbsp;— Hald 테이블에 무작위 노이즈를 추가하여 LUT에서 결함 픽셀로 변함(**0**으로 초기화).
* **Lens Corrections**(왜곡 및 색수차 교정)&nbsp;— 모든 확인란 선택 해제.
* **마스크(Masks)**&nbsp;— 그라데이션, 브러시, 방사형 필터, 특히 **AI 마스크**(하늘, 피사체, 인물 선택)는 Hald로 설정을 복사하기 전에 완전히 삭제하세요.

## Lightroom Classic에서 빠른 Hald 내보내기 절차

1. **Aura LUT Converter**에서 생성한 원하는 크기의 **Hald CLUT**(또는 **OBS CLUT**) 기준 차트를 **Lightroom Classic**으로 가져옵니다.
2. **Develop** 모듈의 **Basic&nbsp;→ Profile** 섹션에서 기본 프로필로 **Adobe Standard**(또는 **Color**)가 선택되어 있는지 확인합니다.
3. 원하는 프리셋을 적용한 다음 공간 및 적응형 보정 항목(**Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**)을 모두 0으로 초기화하고 모든 로컬 및 AI 마스크를 삭제합니다.
4. 색상과 대비의 미세 조정에는 **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** 및 **Black&nbsp;&amp;&nbsp;White**만 사용합니다.
5. 내보내기 창(**File&nbsp;→ Export**)을 열고 4가지 필수 매개변수를 확인합니다.
   * **File Settings&nbsp;→ Image Format:** 반드시 **PNG** 또는 **TIFF**(무압축 또는 **LZW&nbsp;/ ZIP** 압축).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** 반드시 **sRGB** 및 **16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **비활성화**(예: 512×512&nbsp;px 등 테이블의 정확한 해상도를 유지하려면 확인란이 해제되어 있어야 함).
   * **Output Sharpening&nbsp;→ Sharpen For:** **비활성화**(출력 선명하게 확인란 해제).
6. 얻어진 파일을 **Aura LUT Converter**에서 **.CUBE**(또는 원하는 다른 형식)로 변환합니다.

> [!TIP]
> **정밀한 색상 미세 조정을 위한 실용 팁:** 사람의 눈은 Hald CLUT의 알록달록한 사각형에서 색상을 수학이 읽는 방식대로 인식하지 못합니다. 따라서 RAW가 아닌 **래스터 이미지(sRGB의 16비트 PNG 또는 TIFF)**로 Lightroom에 가져온 일반 대조 사진에서 프리셋을 맞추고 다듬는 것이 훨씬 편리합니다. 이러한 이미지는 Hald CLUT 테이블과 완전히 동일한 색상 엔진을 거칩니다. 참조 보기 모드(**Reference View**, 단축키 <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>)를 켜고 대조 PNG/TIFF의 곡선과 색조를 원본 RAW 프리셋과 완전히 일치하도록 조정한 뒤 완성된 설정을 기준 Hald CLUT 차트로 복사(<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>(Windows) 또는 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>(macOS))하세요.
