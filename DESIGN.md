# Repo-V2 Design System

## 1. Atmosphere & Identity

Repo-V2 is a dark, quiet school-work surface: compact, direct, and built for repeated student and teacher workflows. The signature is layered charcoal UI with bright submission status accents, where rows and cards feel tappable without decorative noise.

## 2. Color

### Palette

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Surface/page | `--repo-gray-100` | `#F8F8F8` | App background |
| Surface/dark | `--repo-bg-main` | `#181819` | Header, footer, primary rows |
| Surface/dark-muted | `--repo-bg-main-lighter` | `#212124` | Active dark rows, selected nav |
| Surface/dark-raised | `--repo-bg-main-point` | `#43434B` | Secondary rows, filled controls |
| Text/inverse | `--repo-gray-50` | `#FFFFFF` | Text on dark surfaces |
| Text/muted | `--repo-gray-500` | `#919191` | Secondary dark-surface labels |
| Text/disabled | `--repo-gray-400` | `#ADADAD` | Placeholder and inactive labels |
| Accent/success | `--repo-main` | `#37E517` | Submitted state |
| Status/error | `--repo-state-error` | `#EB5757` | Error text |

### Rules

- 모든 글자 크기, 굵기, 행간은 `--repo-font-*` 토큰 또는 해당 토큰을 사용하는 텍스트 유틸리티만 사용합니다.
- 모든 색상은 이 문서의 color token 또는 `src/shared/styles/colors.css`에 선언된 `--repo-*` 토큰만 사용합니다.
- 기능 구현 중 필요한 글자/색상 값이 토큰에 없으면 CSS에 임의 값을 쓰지 말고 먼저 디자인 토큰을 추가하고 이 문서에 용도를 기록합니다.
- 예외적으로 SVG/이미지 내부 표현, QR/픽셀 패턴, 외부 에셋 원본 색처럼 디자인 토큰으로 제어할 수 없는 값만 raw value를 허용합니다.
- Dark primitives use tonal-shift depth before shadows.
- Green is reserved for submitted/success status.
- Error red appears only with validation feedback.

## 3. Typography

### Scale

| Level | Token | Usage |
| --- | --- | --- |
| Title/large | `--repo-font-title-large-*` | Page-level emphasis only |
| Display/mega | `--repo-font-display-mega-*` | Landing final CTA only |
| Display/large | `--repo-font-display-large-*` | Landing hero headline only |
| Display/medium | `--repo-font-display-medium-*` | Landing line-art statement only |
| Display/small | `--repo-font-display-small-*` | Landing gradient CTA supporting lines |
| Title/medium | `--repo-font-title-medium-*` | Large modal emphasis and rare showcase headings |
| Title/small | `--repo-font-title-small-*` | Primary row labels, card titles, modal headings |
| Title/tiny | `--repo-font-title-tiny-*` | Navigation, buttons |
| Body/large | `--repo-font-body-large-*` | Prominent row metadata |
| Body/medium | `--repo-font-body-medium-*` | Input text and row actions |
| Body/small | `--repo-font-body-small-*` | Default form text |
| Body/tiny | `--repo-font-body-tiny-*` | Footer/legal text |
| Body/multiline | `--repo-font-body-multiline-line-height` | 150% line height for wrapped control labels and guidance |

### Font Stack

- Primary: Pretendard, system UI fallback.

### Rules

- Letter spacing remains `0`.
- Body text stays at or above 14px.
- 새 UI에서 `font-size`, `font-weight`, `line-height`를 직접 숫자로 지정하는 것은 금지합니다. 반드시 typography token을 참조합니다.

## 4. Spacing & Layout

### Base Unit

All spacing derives from 4px.

| Token | Value | Usage |
| --- | --- | --- |
| `--space-2` | 8px | Tight icon and text clusters |
| `--space-3` | 12px | Compact row gaps |
| `--space-4` | 16px | Form and row internal spacing |
| `--space-5` | 20px | Default inset |
| `--space-6` | 24px | Card inset |
| `--space-8` | 32px | Component groups |
| `--space-10` | 40px | Large cards and modal rhythm |

### Grid

- Desktop publishing target: 1440px to 1920px wide.
- Components are fluid by default and receive width from their parent.
- Reusable controls target app-scale CSS pixels, not exported screenshot pixels: rows 56px, headers 64px, inputs 56px by default.
- Mobile support is basic reflow protection, not final polish for this milestone.

Layout: 기업 인증 화면 — 좌상단 Repo 로고와 화면 중앙의 단일 폼 → cover (첨부 디자인 기준). 화면이 낮을 때 문서가 세로로 스크롤되며 코드 네 칸은 한 줄에서 줄어든다.

Layout: 도서관 이력서 열람 — 헤더와 열람 영역 사이는 8px을 둔다. 기업 필터는 넓은 화면에서 검색 도구 오른쪽에, 좁은 화면에서 검색 도구와 이력서 위에 배치한다.

## 5. Components

### AppHeader
- **Structure**: `header > Logo + nav + action`
- **Variants**: student, teacher, public
- **States**: nav default, selected, focus
- **Accessibility**: landmark header, current page conveyed through `aria-current`
- **Motion**: 120ms background and color transition

### LinkRow
- **Structure**: row button/link with primary text, optional status/date, optional trailing text, chevron
- **Variants**: submitted, missing, neutral
- **States**: default, active, focus
- **Accessibility**: interactive element supplies an accessible label through visible text

### ClassCard
- **Structure**: large rounded button with class name, count, chevron
- **Variants**: default, selected
- **States**: default, hover, focus

### TextSlot
- **Structure**: label, display text, optional editable input-like slot, optional error
- **Variants**: compact, wide
- **States**: read, edit, error

### MajorInputGroup
- **Structure**: stacked input rows with validation text
- **States**: default, error

### SearchField
- **Structure**: rounded input with search icon button
- **States**: default, focus

### MajorList
- **Structure**: section label plus full-width major rows
- **States**: row default, selected, focus

### AppFooter
- **Structure**: footer with product name, address, phone lines, legal links
- **Accessibility**: footer landmark

### LandingPage
- **Source**: Figma `okhxw8EuxX4OTiZDkXpCcT`, node `1647:33411` (`랜딩페이지시안1`)
- **Structure**: 1920px reference canvas translated into a responsive public homepage with dark hero, 1360px feature rail, resume-document visuals, feedback preview, CTA strip, and footer
- **Geometry**: desktop content follows the Figma 1360px inner width, 64px header side padding, 380px hero left anchor, and 732px hero media anchor through fluid `clamp()` constraints
- **States**: CTA links expose hover and focus outlines without changing layout
- **Assets**: Figma-exported media lives under `/assets/landing/*` to avoid temporary Figma asset URLs
- **Responsive**: desktop preserves the Figma two-column staging; tablet/mobile stacks content and scales display typography through declared display tokens

### LibraryBook
- **Structure**: fixed-ratio book cover link using `/assets/library-book-cover.svg` as the cover source, with year, generation, grade, and action text layered above it
- **States**: default, hover, focus

### PortfolioUrlModal
- **Structure**: dialog panel with title, description, input and actions
- **States**: default, error, pending through disabled actions
- **Accessibility**: dialog role and labelled title

### StudentHomeProgress
- **Data**: user information, resume progress and notifications load independently from `/user`, `/user/progress` and `/alram`.
- **States**: the progress panel announces loading and displays the server error message on failure. Only a successful response displays a progress bar; an unknown value is never shown as 0%. Other home sections remain usable when one request fails.

### ProfileImageCrop
- **Structure**: a native modal dialog, at most 440px wide, contains a full-photo preview up to 280px with a square crop selection, four corner resize handles, three labelled range controls and cancel/apply actions. Charcoal surfaces and existing body/tiny typography keep it compact.
- **Interaction**: drag the square selection or use arrow keys to move it; drag any corner to resize it while retaining a 1:1 aspect ratio and remaining inside the photo. Zoom ranges from 1× to 3×. The area outside the selection is dimmed, and neutral 16px corner handles make resizing visible. Horizontal and vertical sliders provide keyboard and touch alternatives. The preview and exported square use the same crop geometry and preserve the original image ratio.
- **States**: loading, ready, conversion pending and readable error; applying uploads a 512px square PNG, while cancel/Escape uploads nothing. Object URLs are released on close.
- **Accessibility**: native dialog focus trapping and restoration, labelled controls, visible focus and an announced error. The panel scrolls within the viewport on small screens; movement is immediate without animation.

### StudentClassDialog
- **Scroll ownership**: a viewport-bounded flex column keeps the class heading, update time, divider and close button visible; only the student list scrolls, with `min-height: 0` and `overflow-y: auto`.
- **Responsive**: the panel fits the overlay's available height on desktop, short windows and mobile; its usual minimum height shrinks when the viewport requires it.
- **Reference**: frontend layout mechanics `scroll-body-shell`; the StyleGallery reference host was unavailable during this targeted scroll repair.

### AuthCard
- **Structure**: 340px dark brand panel + 470px light form panel
- **Variants**: student login, signup step, reversed teacher login
- **States**: default, pending, error, success
- **Responsive**: desktop uses a stable 810px by 484px card; mobile reflows to a single 430px column

### 기업 인증 화면

- **구성**: 단색 다크 배경, 좌상단 Repo 홈 링크, 중앙의 인증 제목과 16자리 형식 안내, 하이픈으로 나뉘는 네 입력칸, 주 동작인 「입장하기」 버튼.
- **크기**: 데스크톱 입력칸은 약 112×56px, 입력 줄 전체 폭은 556px, 버튼은 너비 200px, 최소 높이 36px이다. 좁은 화면에서는 입력칸 폭을 줄이고 버튼 최소 높이를 44px로 키운다.
- **입력**: 영문과 숫자를 받으며 소문자는 대문자로 표시한다. 전체 코드를 붙여넣으면 네 칸이 채워지고, 직접 입력하면 네 글자마다 다음 칸으로 이동한다.
- **상태**: 각 입력칸에 키보드 포커스를 표시한다. 전체 코드를 채우면 제출할 수 있고, 인증 실패는 입력 줄 아래에 표시한다.

### AuthAccountPrompt
- **Structure**: 14px muted prompt plus semibold route link below the primary action
- **Variants**: signup link from login, login link from signup
- **Layout**: positioned outside the form flow so adding it does not resize the authentication card
- **Accessibility**: visible link text names the destination action

### ResumeEditorSheet
- **Structure**: document-sized editable sheet with compact identity header, muted intro panel, skill chips, markdown activity/project body, and optional QR/project image placeholder
- **Variants**: profile page, project page, free page
- **Markdown hierarchy**: H1 uses title/small (24px), H2 title/tiny (16px), H3 body/tiny (14px) and H4 body/very-tiny (12px), all with title/tiny semibold weight. Editor and saved readers use the same scale.
- **Text fidelity**: preserve authored blank rows exactly; independent quote blocks use a non-rendered `<!-- repo:quote-break -->` boundary, while soft line breaks stay inside one quote. Quote contents support lists and inline formatting. Empty formatted content emits no hidden heading/bold markers. Markdown H1–H4 and inline-image size limits match between editor and all readers; enlarged identity/intro typography is separate.
- **Bold fidelity**: semantic `strong`/`b` use relative `bolder` weight in both editing and reading. Block typography, including list weights, must not be interpreted as an authored bold mark. Bold survives saving, reloading, and switching back to editing; toggling it off preserves the list.
- **Pagination and history**: determine overflow from actual document-pixel height and rendered markdown rather than a fixed line quota. Editor and reader use the same fixed 610.338×864 document and viewport transform. Page transforms and operating-system user agents do not change document capacity. Splitting a long authored line retains quote/list/heading prefixes and inline formatting on each continuation; image and link syntax remains indivisible. Paste plus automatic page creation is one undoable document action; Undo/Redo restores the pages and their IDs together.
- **Quotes**: consecutive `>` lines form one block with explicit line breaks and a continuous neutral quote rule. A bare `>` keeps an empty quoted line; a blank unquoted line separates quotes. Saving and reopening preserve inline formatting and line breaks. Enter exits a quote into a normal paragraph; Shift+Enter continues within the quote.
- **States**: editable text, placeholder, focus, empty skill list, hover-revealed skill delete
- **Layout**: mirrors the resume preview density rather than form density; controls keep transparent document styling and use existing typography tokens
- **Accessibility**: editable fields keep labels through visually hidden text, toolbar buttons expose action labels, and focus remains visible without changing sheet geometry

- **Project period**: retain the inline start ~ end text fields and pencil affordance; both values are free strings, with start example “예: 2026.03” and end example “예: 진행 중”. Keep saved text as entered apart from surrounding whitespace; never coerce it to dates. The pencil focuses the end field.
- **Project image size**: editor offers a compact “이미지 크기” disclosure beside the uploaded image; labelled width/height number controls accept 40–160 document px, with an 80×80 reset. Changes apply on blur/Enter, images use contain to preserve aspect ratio, and editor/teacher/library share the same dimensions. Store explicit dimensions in a reserved leading `<!-- repo:project-image-size=WxH -->` document comment until the backend exposes layout fields; strip that metadata from editable/visible text. Existing images retain their current default dimensions until resized. Controls use body/very-tiny typography, neutral input borders, existing spacing tokens, and visible keyboard focus.
- **Project image upload preview**: selecting a file opens a native dialog using the existing compact image-dialog surface. A white document preview shows the selected image in its chosen 40–160px width/height box with `contain`; the shared number controls update the preview and offer the existing 80×80 reset. Apply uploads the original file and commits its URL and display size together only after upload succeeds. Cancel/Escape uploads nothing, restores trigger focus, and preserves the previous image/size. Invalid or unreadable files announce an error and cannot be applied; object URLs are released on close. The dialog fits and scrolls inside short/mobile viewports.
- **Body image attachment**: selecting a file uploads the original image and inserts it at the saved caret with its original aspect ratio. Click the image to adjust its display size.
- **Body image size**: clicking a body image or pressing Enter while it is focused opens the existing compact native image-dialog surface, titled “본문 이미지 크기 조절”. Labelled width/height fields accept 24–512 / 24–640 document px, with a live contained preview and “기본 크기로” reset. Apply updates only the selected image, remains undoable, and stores optional `{width=W height=H}` after its Markdown image token; Cancel/Escape preserves the document. Explicit dimensions override the legacy 128px height limit consistently in editing and every reader. Images retain their original aspect ratio within the chosen box; pagination treats the complete image token and size as indivisible. The dialog scrolls within short viewports and returns keyboard focus to the image.

### TeacherResumeFeedback
- **Source**: Figma `okhxw8EuxX4OTiZDkXpCcT`, nodes `700:59455` (목록) and `700:59554` (선택 및 삭제)
- **Layout**: user-requested compact revision uses a 320px desktop panel, 52px header, 44px rows and 12px list gaps; selected feedback actions stay at the panel bottom.
- **Typography**: student and teacher row titles and details use body/tiny (14px); dates use body/very-tiny (12px), below the title.
- **Content**: the first line is the summary. Expanded content contains only subsequent lines; a single-line comment has no duplicate detail block.
- **Position contract**: teacher placement and student feedback review share the saved resume and a shared fixed 610.338×864 document layout, including FREE pages. The canvas restores the weekend maximum page height of 864px, its 551:780 aspect ratio, and its original clamped header dimensions and spacing. Per the subsequent user adjustment, retain this page size but keep the current header/intro typography at its 1.2 scale while restoring only PROFILE/PROJECT/FREE markdown body text to 10px; markdown headings retain their hierarchy; feedback controls keep their existing screen size. A 780px canvas would lose 84px (roughly five body lines); use the 864px content capacity and scale it consistently on smaller screens. The weekend layout was fluid, so smaller viewport layouts are not reproduced individually. Student, teacher and both library readers share the same measured viewport sizing and 980px pagination breakpoint. Resize scales the document rather than reflowing its text; feedback controls retain their 36px display size. Coordinates are page-relative ratios; legacy pixel coordinates retain their original 423×599 data base in both roles. Student feedback review uses the saved document preview, preserving unsaved edits separately until editing is resumed, so editor toolbars, current user metadata and scrolling inputs never become the feedback coordinate surface.
- **Page identity**: existing server page IDs follow their pages across insertion, deletion and reordering; only indexes change. New pages send an empty ID. Saving applies issued IDs from the response (or a detail reload for older responses) to the submitted pages, without assigning them to pages created or moved while the save was pending. Feedback remains attached to existing page IDs.
- **Pagination**: student, teacher and library readers show two pages on wide screens and one on narrow screens; previous/next controls remain reachable at every width, including an odd final page. Read-only documents scale the same fixed page layout. Long project input, including pasted text, continues on FREE pages immediately after its project, preserving following projects and existing content. The five-page limit must produce a visible message while retaining the complete input rather than truncating it.
- **Markers**: student and teacher documents use a 36px balloon with a 26px author glyph. The 2026-10-25 third screenshot is the shape contract: the author and message are separate, with a gap of 0.4 times the marker size. The title-only message has a broad curved upper-left corner, a square lower-left corner and a rounded right end, including when it opens to the left. Its height matches the marker; its minimum width is 2.8 times the marker size, capped by the available document space and 240px. Status badges and completion icons stay in the feedback panel rather than inside the message. A transparent hover bridge keeps the message open across the gap.
- **States**: viewing, expanded detail, selection, deletion pending, deletion failure, placement, draft and creation pending are distinct. Viewing alone never places a new feedback marker.
- **Accessibility**: list triggers expose expanded state, selection has labelled controls, placement has a keyboard-accessible page-center action, and Escape cancels drafting. Narrow viewports keep the composer and panel actions reachable.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
| --- | --- | --- | --- |
| Micro | 120ms | ease-out | Button and row feedback |
| Standard | 200ms | ease-in-out | Modal and selected state shifts |
| Landing reveal | 480ms | cubic-bezier(0.2, 0, 0, 1) | Public landing hero line and section entry |
| Landing scroll | IntersectionObserver reveal | cubic-bezier(0.2, 0, 0, 1) | Public landing sections revealed when entering the viewport |

Only `transform`, `opacity`, `filter`, background, border, and color transitions are used in this component pass.
Landing motion follows a Toss-style reveal pattern: line-level 16px y-offsets, fast opacity settling, nearly no blur, no decorative scale, and internal staggered groups. Reduced-motion users receive the fully settled layout without transform animation.

## 7. Depth & Surface

### Strategy

Mixed tonal-shift with restrained shadows for raised cards and modal surfaces.

| Level | Value | Usage |
| --- | --- | --- |
| Book | `0 14px 32px rgba(17, 17, 17, 0.28)` | Library book card |
| Modal | `0 20px 60px rgba(17, 17, 17, 0.18)` | URL modal |

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- Target WCAG 2.2 AA.
- Every interactive primitive exposes visible focus.
- Components must tolerate long Korean labels without overlap.

### Accepted Debt

| Item | Location | Why accepted | Owner / Exit |
| --- | --- | --- | --- |
| Pixel-perfect reference matching | Shared component showcase | User requested final visual drift to be handled in later QA | Final publishing QA |
