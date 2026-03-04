
<plan_name>반야루틴 MVP 구현 계획</plan_name>
<plan_description>반야루틴 MVP의 디자인 시스템과 핵심 화면을 단계별로 구현합니다. 우선 프론트엔드 UI를 목업 데이터로 완성한 뒤, 필요 시 백엔드를 연동합니다.</plan_description>

<plan_steps>
<plan_step>
<step_title>1단계: 디자인 시스템 세팅</step_title>
<step_description>XML 상세서의 디자인 토큰을 Tailwind CSS 변수로 전환합니다.
- 컬러 토큰 (Light/Dark 모드 전체): theme.bg, primary(#5B5EF5), secondary(#18B7A5), accent(#FF8A4C), 상태색(success/warning/error/info), 캐릭터 컬러(라토 #FBBF24, 호담 #34D399)
- 타이포그래피: Pretendard 폰트 적용, display/h1/h2/h3/body1/body2/caption/overline 스케일
- Spacing(4px 그리드), Radius(sm~pill), Shadow(0~3단계), Motion(fast/base/slow) 토큰
- 모바일 퍼스트 레이아웃: maxWidth 560px, 좌우 패딩 20px, 앱바 56px, 탭바 64px</step_description>
</plan_step>

<plan_step>
<step_title>2단계: 공통 컴포넌트 구축</step_title>
<step_description>상세서 기준으로 핵심 컴포넌트를 제작합니다.
- **Button**: Primary/Secondary/Ghost/Destructive 4가지 변형, 7개 상태(default~error), 높이 40/48/56px
- **Input/Textarea**: 포커스 링, 에러 상태, helper 텍스트 포함
- **Card**: 16px padding, radius 16px, hover/active/loading(skeleton) 상태
- **Modal/Drawer(Bottom Sheet)**: 스크림 배경, 애니메이션, 포커스 트랩
- **Toast**: success/warning/error/info 4타입, 하단 위치 고정
- **앱 레이아웃**: 상단 앱바 + 하단 탭바(홈/캘린더/채팅/마이) 네비게이션 구조</step_description>
</plan_step>

<plan_step>
<step_title>3단계: 온보딩 화면 (초기 진단)</step_title>
<step_description>앱 첫 진입 시 사용자 정보를 수집하는 스텝퍼 흐름입니다.
- 도트 인디케이터(8px, gap 6px)로 진행 상태 표시
- 한 화면 한 문항 원칙 (3~5문항)
- 객관식 선택 카드: 선택 시 active 배경 + 체크 아이콘
- 캐릭터(라토/호담) 가이드 말풍선: radius 16px, 최대 2줄
- 완료 후 메인 캘린더 화면으로 전환</step_description>
</plan_step>

<plan_step>
<step_title>4단계: 기세 캘린더 (홈 화면)</step_title>
<step_description>메인 화면으로 월간 캘린더와 오늘의 운세/미션을 보여줍니다.
- 캘린더 헤더: "오늘의 기운" 문구 + 상태 칩
- 날짜 셀: 44x44px 터치 영역, 미션 완료 시 스탬프(24x24px) 우하단 표시
- 날짜 선택 시 해당 일의 상세 정보를 하단 카드 또는 드로어로 표시
- 캐릭터 가이드 말풍선으로 오늘의 행동 제안
- 목업 데이터로 운세/기운 정보 표현</step_description>
</plan_step>

<plan_step>
<step_title>5단계: AI 채팅 화면</step_title>
<step_description>사주/운세 기반 AI 상담 채팅 인터페이스입니다.
- 유저 말풍선: bg #5B5EF5, 흰색 텍스트, 최대 폭 78%
- AI 말풍선: bg surface.2, 기본 텍스트색, 하단 디스클레이머 영역
- 타이핑 인디케이터: 3 dots, 1200ms 애니메이션
- 텍스트 입력 영역 + 전송 버튼 (키보드 대응)
- 목업 AI 응답으로 대화 흐름 시연</step_description>
</plan_step>

<plan_step>
<step_title>6단계: 구독/페이월 & 리포트</step_title>
<step_description>유료 구독 안내와 월간 리포트 화면입니다.
- 구독 플랜 카드: 가격/혜택 비교표 (3개 항목 이내 요약)
- 월간 리포트: KPI 카드 3~5개 (숫자 tabular 정렬), 해석 문장 포함
- 요약 카드 우선, 필요 시 상세 표 패턴 적용</step_description>
</plan_step>
</plan_steps>
