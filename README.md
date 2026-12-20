# DEEPER® — 개인 포트폴리오 웹사이트

Figma **"디퍼 포폴2"** 디자인을 바탕으로 제작한 반응형 개인 포트폴리오 웹사이트입니다.

## 폴더 구조

```
deeper-portfolio/
├── index.html          # 메인 페이지 (고정 메뉴, 필터, 5컬럼/2컬럼 Masonry)
├── about.html          # About 전용 페이지
├── work.html           # 작업물 상세 페이지 (원본 전체 보기 + 좌우 이전/다음 화살표)
├── css/
│   └── style.css       # 반응형 스타일 (Desktop >= 561px 1420px / Mobile <= 560px 393px)
├── js/
│   ├── works-data.js   # 작업물 목록 데이터 (이미지 경로, 제목, 태그, 설명)
│   ├── main.js         # Masonry 갤러리, 필터, 모바일 드로어 메뉴
│   └── detail.js       # 상세 페이지 렌더링 및 좌우 화살표/키보드 이동
└── assets/
    └── works/          # 실제 그림·사진 이미지 파일을 넣는 폴더
```

## Visual Studio Code에서 실행하는 방법

1. VS Code에서 `deeper-portfolio` 폴더를 엽니다 (`File → Open Folder...`).
2. **Live Server** 확장이 설치되어 있다면 `index.html`을 열고 우측 하단 **`Go Live`** 를 클릭합니다. (또는 `index.html` 파일을 브라우저로 직접 열어도 동작합니다.)

## 내 그림·사진 이미지 넣는 방법

1. `assets/works/` 폴더를 만들고 이미지 파일(예: `01.jpg`, `02.png`)을 넣습니다.
2. `js/works-data.js` 파일에서 각 항목의 `image` 값을 수정합니다:
   ```js
   image: "assets/works/01.jpg",
   ```
3. 메인 썸네일은 `thumbHeight`(세로 길이)와 `cropFocus`(크롭 기준 위치)에 따라 일부만 잘려 보이며, 클릭 시 `work.html`에서 원본 이미지 전체를 감상할 수 있습니다.
4. `about.html`의 프로필 사진도 `assets/profile.jpg`를 넣은 뒤 `<img src="assets/profile.jpg" alt="Profile" />`로 교체하시면 됩니다.
