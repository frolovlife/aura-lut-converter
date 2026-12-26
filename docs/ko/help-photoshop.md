# Adobe Photoshop 조정 레이어로 LUT 만들기

많은 전문가들이 사진이나 동영상 작업을 빠르게 처리하기 위해 Adobe Photoshop에서 컬러 그레이딩을 구성한 뒤 내장 도구(**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**)를 사용해 결과를 **.CUBE**로 내보냅니다. 하지만 Photoshop은 자체 도구와 궁합이 좋지 않아 복잡한 혼합 모드, 중첩된 그룹 또는 복제된 레이어를 무시하는 경우가 많으며, 그 결과 LUT가 오류와 함께 저장되거나 완전히 비어 있는 상태로 저장되곤 합니다.

> [!TIP]
> **Hald CLUT 방식이 Photoshop 기본 내보내기보다 더 신뢰할 수 있는 이유:** 기본 내보내기는 배경 레이어(*Background*) 위에 있는 단순한 조정 레이어만 수학적으로 «재계산»하려고 시도합니다. 반면 **Hald CLUT** 방식은 Photoshop이 전체 레이어 스택, 혼합 모드 및 불투명도를 16비트 색 심도로 테이블의 픽셀에 직접 정직하게 렌더링하므로 최종 LUT가 이미지의 컬러 그레이딩을 일대일로 정확히 재현합니다.

## 1. 완벽하게 전송되는 항목(안심하고 사용)

픽셀 단위로 색상과 밝기를 변경하는 모든 조정 레이어 및 칠 레이어는 손실 없이 Hald CLUT에 기록됩니다.
* **Curves(곡선) 및 Levels(레벨)**&nbsp;— 전체 광도 곡선 및 채널별(Red, Green, Blue) 조정.
* **Selective Color(선택 색상)**&nbsp;— 특정 색상 범위 및 중성 톤의 미세 조정.
* **Color Balance(색상 균형)**&nbsp;— 어두운 영역, 중간 톤 및 밝은 영역의 개별 균형 조정.
* **Hue/Saturation(색조/채도) 및 Vibrance(생동감)**&nbsp;— Lightroom과 달리 여기서는 *Vibrance*가 픽셀에 직접 렌더링되어 예상치 못한 변화 없이 그대로 전송됩니다.
* **Channel Mixer(채널 혼합) 및 Black&nbsp;&amp;&nbsp;White(흑백)**&nbsp;— 채널 간 교차 혼합 및 단색 변환.
* **Gradient Map(그레이디언트 맵), Photo Filter(포토 필터), Color Lookup(색상 검색)**&nbsp;— 여러 개의 기존 LUT를 하나로 결합하는 작업 포함.
* **Solid Color(단색) 및 혼합 모드가 적용된 레이어**&nbsp;— 임의의 불투명도(*Opacity* 및 *Fill*)가 적용된 *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* 모드의 칠 및 톤 레이어.

## 2. 내보내기 전에 비활성화해야 할 항목

다른 모든 3D&nbsp;LUT와 마찬가지로 좌표나 인접 픽셀에 의존하는 공간 효과는 테이블에 기록될 때 아티팩트로 변합니다.
* **레이어 마스크(Layer Masks)**&nbsp;— 조정 레이어에 적용된 그레이디언트, 방사형 또는 브러시 마스크(삭제하거나 마스크 썸네일을 <kbd>Shift</kbd>&nbsp;+ 클릭하여 일시 비활성화).
* **고급 필터, 흐림 효과, 선명 효과 및 노이즈**&nbsp;— 텍스처, 그레인 또는 비네팅이 포함된 *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter*.
* **비네팅 및 빛 번짐**&nbsp;— 프레임 가장자리의 방사형 그레이디언트 및 후광 효과.

## Hald CLUT를 통한 단계별 LUT 생성 절차

1. **Aura LUT Converter**에서 기준 차트를 생성합니다(**Identity Hald CLUT**&nbsp;— 대부분의 작업에는 **Level&nbsp;8&nbsp;— 512×512&nbsp;px**가 가장 적합합니다).
2. 생성된 PNG 파일을 **Adobe Photoshop**에서 열고 문서가 **16비트** 모드와 sRGB 프로필로 설정되어 있는지 확인합니다.
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel**(**16&nbsp;Bits/Channel** 옆에 체크 표시가 있어야 함).
   * 문서의 색상 프로필&nbsp;— **sRGB IEC61966-2.1**.
3. 작업 프로젝트에서 조정 레이어가 들어 있는 폴더나 그룹을 Hald CLUT 레이어 위로 드래그합니다(또는 *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting*, *Grain*을 먼저 비활성화한 후 Hald 레이어 사본에 **Camera Raw Filter**를 적용합니다).
4. 레이어에 마스크나 공간 효과가 없고 이미지에 테두리가 없으며 크기가 변경되지 않았는지 확인합니다(캔버스 크기는 정확히 512×512&nbsp;px로 유지되어야 함).
5. **File&nbsp;→ Save a&nbsp;Copy**(또는 **File&nbsp;→ Export&nbsp;→ Export As**)를 통해 결과를 무손실로 저장합니다.
   * 형식: **PNG(16비트)** 또는 **TIFF(16비트, 무압축 또는 LZW&nbsp;/ ZIP)**.
   * *Export As*를 사용하는 경우: 프로필이 이미 sRGB라면 **Convert to&nbsp;sRGB** 체크를 해제하고 비율은 반드시 **100%**로 유지하세요.
6. 저장된 파일을 **Aura LUT Converter**에 추가하여 **.CUBE**(권장 그리드 **33×33×33**) 또는 원하는 다른 형식으로 변환합니다.

> [!WARNING]
> **Save for Web (Legacy)를 사용하지 마세요:** 구형 *Save for Web* 내보내기는 색 심도를 강제로 **8비트**로 낮추어 최종 LUT의 부드러운 그라데이션에 계단 현상을 유발할 수 있습니다. Hald CLUT는 항상 **File&nbsp;→ Save a&nbsp;Copy**를 통해 **16비트** PNG 또는 TIFF로 저장하세요.
