# 다양한 프로그램에서 LUT 적용 방법

아래는 가장 인기 있는 동영상 편집기, 사진 편집기, 스트리밍 소프트웨어 및 모바일 앱에서 완성된 LUT 테이블을 불러오는 간단한 안내입니다.

<details>
<summary>Adobe Premiere Pro</summary>

1. **Color**(색상) 작업 영역 또는 **Lumetri Color**(Lumetri 색상) 패널을 엽니다.
2. 기본 기술 보정(예: Log에서 Rec.709로 변환)의 경우 **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** 탭을 열고 **.CUBE** 파일을 선택합니다.
3. 창의적인 색보정의 경우 **Creative&nbsp;→ Look&nbsp;→ Browse...** 탭을 열고 **.CUBE** 파일을 선택한 뒤 필요에 따라 **Intensity** 슬라이더로 강도를 조절합니다.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. 프로젝트 설정(**File&nbsp;→ Project Settings** 또는 오른쪽 하단의 톱니바퀴 아이콘)을 열고 **Color Management** 섹션으로 이동합니다.
2. **Lookup Tables** 블록에서 **Open LUT Folder**를 클릭하고 열린 폴더에 **.CUBE** 또는 **.3DL** 파일을 복사한 다음 **Update Lists**와 **Save**를 차례로 클릭합니다.
3. **Color** 페이지로 이동하여 원하는 노드(Node)를 마우스 오른쪽 버튼으로 클릭하고 **LUT**를 선택한 뒤 추가한 파일을 고릅니다(또는 왼쪽 상단의 **LUTs** 패널에서 LUT를 노드 위로 직접 드래그합니다).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. **Adjustments**(조정) 패널을 열고 **Color Lookup**(색상 검색) 조정 레이어를 생성합니다.
2. **Properties**(속성) 패널에서 **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...** 드롭다운 목록을 클릭합니다.
3. **.CUBE** 또는 **.3DL** 파일을 선택합니다. 레이어의 불투명도(*Opacity*)를 통해 효과의 강도를 부드럽게 조절할 수 있습니다.
</details>

<details>
<summary>Affinity Photo</summary>

1. **Layers**(레이어) 패널 하단에서 조정 레이어 아이콘(**Adjustments**)을 클릭하고 **LUT**를 선택합니다.
2. 열리는 창에서 **Load LUT...**를 클릭하고 **.CUBE** 또는 **.3DL** 파일을 선택합니다.
3. 필요에 따라 레이어 불투명도(*Opacity*) 또는 혼합 모드를 조절합니다.
</details>

<details>
<summary>Final Cut Pro</summary>

1. 효과 브라우저(**Effects**, 단축키 <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>)를 열고 **Color** 카테고리에서 **Custom LUT** 효과를 찾습니다.
2. 타임라인의 원하는 클립이나 조정 레이어 위로 **Custom LUT**를 드래그합니다.
3. 오른쪽 인스펙터에서 **LUT&nbsp;→ Choose Custom LUT...** 목록을 열고 **.CUBE** 파일을 선택한 뒤 **Mix** 슬라이더로 강도를 조절합니다.
</details>

<details>
<summary>OBS Studio</summary>

1. **Sources**(소스) 블록에서 카메라, 게임 캡처 또는 장면을 마우스 오른쪽 버튼으로 클릭하고 **Filters**(필터)를 선택합니다.
2. **Effect Filters**(효과 필터) 섹션에서 **+**를 클릭하고 **Apply LUT**(LUT 적용) 필터를 추가합니다.
3. **Browse**(찾아보기)를 클릭하여 **.CUBE** 파일 또는 **OBS CLUT**(`*_OBS.png`)를 선택한 뒤 **Amount**(양) 슬라이더로 강도를 조절합니다.
</details>

<details>
<summary>Concat</summary>

**Concat** 인터페이스는 모든 플랫폼(Windows, macOS, Linux, Android, iOS)에서 동일하게 구성되어 있습니다.
1. 프로젝트를 열고 타임라인에서 원하는 비디오 클립을 선택한 다음 **Adjust**(조정) 또는 **Filters**(필터) 패널을 엽니다.
2. **LUT** 카테고리로 이동하여 가져오기 버튼(**+&nbsp;/ Import**)을 누르고 **.CUBE** 파일을 선택합니다.
3. 슬라이더를 사용하여 LUT 적용 강도를 조절합니다.

*참고:* Concat의 일부 최신 모바일 빌드에서는 엔진 업데이트 과정에서 개발자가 사용자 지정 LUT 가져오기 버튼을 일시적으로 숨겼습니다. 기능이 복원되면 동일한 방식으로 가져오기가 작동합니다.
</details>

<details>
<summary>Movavi</summary>

1. **필터** 탭(왼쪽 패널의 마술봉 아이콘)으로 이동하여 **LUT** 카테고리를 엽니다.
2. **LUT 추가**(또는 **+** 아이콘)를 클릭하고 컴퓨터에서 **.CUBE** 또는 **.3DL** 파일을 선택합니다.
3. 추가된 LUT를 타임라인의 원하는 비디오 클립 위로 드래그하고 클립의 별표 아이콘을 클릭하여 강도를 조절합니다.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. 왼쪽 상단 메뉴에서 **Adjustment**(조정) 탭을 열고 **LUT** 섹션으로 이동합니다.
2. **Import**(가져오기)를 클릭하고 **.CUBE** 또는 **.3DL** 파일을 불러옵니다.
3. 불러온 LUT를 동영상 위 트랙으로 드래그하고 **Strength** 슬라이더로 강도를 조절합니다.
</details>

<details>
<summary>VN Video Editor</summary>

1. 타임라인에서 동영상을 선택하고 하단 메뉴에서 **Filter**(필터)를 누른 다음 필터 목록 왼쪽의 **+**(추가) 버튼을 누릅니다.
2. **Import from File App**(파일 앱에서 가져오기)을 누르거나 시스템 «공유» 메뉴를 통해 **.CUBE** 파일을 VN으로 보냅니다.
3. 프리셋 폴더를 만들거나 선택한 뒤 가져온 LUT를 클립에 적용하고 강도를 조절합니다.
</details>
