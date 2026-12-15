# Affinity Photo 조정 레이어로 LUT 만들기

**Affinity Photo**는 편리한 조정 레이어(*Adjustment Layers*) 세트를 제공하지만 보정 스택을 **.CUBE** 또는 **.3DL**로 직접 내보내는 기능은 없습니다(*Infer LUT* 기능은 두 장의 사진에서 색상을 추정할 뿐 그리드 크기를 제어할 수 없습니다). **Hald CLUT**를 사용하면 Affinity Photo의 모든 컬러 그레이딩을 품질 손실 없이 완전한 3D&nbsp;LUT 파일로 저장할 수 있습니다.

## 1. 완벽하게 전송되는 항목(안심하고 사용)

픽셀 단위로 색상과 밝기를 변경하는 모든 조정 레이어(**Adjustment Layers**) 및 칠 레이어는 왜곡 없이 Hald CLUT에 기록됩니다.
* **Curves(곡선) 및 Levels(레벨)**&nbsp;— 전체 광도 곡선(*Master*) 및 채널별(*Red*, *Green*, *Blue*) 조정.
* **Selective Color(선택 색상)**&nbsp;— 특정 색상 범위 및 중성 톤의 미세 조정.
* **Color Balance(색상 균형)**&nbsp;— 어두운 영역, 중간 톤 및 밝은 영역의 개별 균형 조정.
* **HSL(색조&nbsp;/ 채도&nbsp;/ 명도) 및 Vibrance(생동감)**&nbsp;— 전역 및 영역별 채도 보정.
* **Channel Mixer(채널 혼합) 및 Black&nbsp;&amp;&nbsp;White(흑백)**&nbsp;— 채널 간 교차 작업 및 단색 변환.
* **Gradient Map(그레이디언트 맵), Photo Filter(포토 필터), Recolour 및 LUT**&nbsp;— 여러 개의 기존 LUT를 하나로 결합하는 작업 포함.
* **Fill Layer(칠 레이어) 및 혼합 모드**&nbsp;— 임의의 불투명도(*Opacity*)가 적용된 *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* 모드의 톤 레이어.

## 2. 내보내기 전에 비활성화해야 할 항목

다른 편집기와 마찬가지로 픽셀 좌표에 의존하는 공간 효과와 마스크는 테이블에 아티팩트를 유발합니다.
* **레이어 마스크(Masks)**&nbsp;— 조정 레이어에 내장된 마스크 및 별도의 마스크 레이어(삭제하거나 *Layers* 패널에서 가시성 체크 해제).
* **라이브 필터(Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette*(완전히 비활성화하거나 삭제).
* **레이어 효과(Layer Effects / FX)**&nbsp;— 광채, 그레이디언트 오버레이(*Gradient Overlay*) 및 윤곽선.

## Hald CLUT를 통한 단계별 LUT 생성 절차

1. **Aura LUT Converter**에서 기준 차트를 생성합니다(**Identity Hald CLUT**&nbsp;— 이상적으로는 **Level&nbsp;8&nbsp;— 512×512&nbsp;px** 또는 **OBS CLUT**).
2. 다운로드한 PNG 파일을 **Affinity Photo**에서 열고 **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**을 통해 문서의 색 심도와 프로필을 확인합니다.
   * **Color Format:** **RGB/16**(채널당 16비트).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. 작업 문서의 조정 레이어 그룹을 Hald CLUT 레이어 위로 복사합니다(또는 *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction*, *Post-Crop Vignette*를 먼저 비활성화한 후 **Develop Persona** 모듈에서 보정을 적용합니다).
4. 모든 마스크와 라이브 필터가 비활성화되어 있고 캔버스 크기가 변경되지 않았는지(512×512&nbsp;px) 확인합니다.
5. 내보내기 창(**File&nbsp;→ Export**)을 열고 매개변수를 설정합니다.
   * **형식:** **PNG** 또는 **TIFF**.
   * **Pixel Format:** **Use document format** 또는 명시적으로 **RGB 16-bit**(16비트).
   * **Size:** 크기 조정 없이 원본 크기(512×512&nbsp;px) 유지.
   * **ICC Profile:** **Use document profile**(*sRGB IEC61966-2.1*).
6. 저장된 파일을 **Aura LUT Converter**의 **«일괄 변환기»** 모듈에 불러와 **.CUBE**(권장 그리드 **33×33×33**) 또는 필요한 형식으로 변환합니다.

> [!TIP]
> 향후 LUT 제작을 목적으로 **Affinity Photo**에서 처음부터 컬러 그레이딩을 만드는 경우, 문서 하단에 테스트 사진과 **Hald CLUT** 테이블 두 레이어를 배치하고 그 위에 공통 조정 레이어 그룹을 추가하면 매우 편리합니다. 사진을 보면서 색상을 조정한 뒤 내보내기 전에 사진 레이어만 숨기면 처리된 **Hald CLUT**만 남게 됩니다.
