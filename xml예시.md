# 반야루틴 MVP UI/UX 구현 상세서 (XML 예시)

아래 XML은 `상세서.md`의 **구조/항목을 누락 없이** 1:1로 매핑한 예시입니다.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<uiuxSpecification product="반야루틴" scope="MVP" platform="mobile" language="ko" version="1.0">
  <basis>
    <item tool="ui-ux-pro-max" why="접근성/터치/레이아웃 우선" />
    <item tool="writing-clearly-and-concisely" why="규칙 중심·군더더기 최소" />
    <item tool="prompt-engineering" why="일관 포맷/표 중심 템플릿" />
  </basis>

  <section id="1" title="디자인 토큰 (Design Tokens)">
    <table id="1-1" title="컬러 토큰 (Light/Dark)" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="theme.bg" value="Light #F7F8FF / Dark #0B1220" usage="앱 기본 배경" rules="화면 기본 배경은 순백(#FFF) 고정 사용 금지(눈 피로↓)" />
      <token key="theme.surface.1" value="Light #FFFFFF / Dark #111A2E" usage="카드/인풋/모달 바탕" rules="텍스트 대비 4.5:1 이상(본문 기준)" />
      <token key="theme.surface.2" value="Light #F8FAFC / Dark #0F172A" usage="섹션 구분/리스트 배경" rules="surface 계층은 2단계까지만(복잡도 제한)" />
      <token key="theme.border" value="Light #E2E8F0 / Dark #243048" usage="구분선/테두리" rules="1px 기본, 강조 필요 시 2px(남발 금지)" />
      <token key="theme.text.primary" value="Light #0F172A / Dark #E5E7EB" usage="제목/본문" rules="본문은 #0F172A급 대비 유지(연회색 본문 금지)" />
      <token key="theme.text.secondary" value="Light #475569 / Dark #A7B0C0" usage="보조 설명/메타" rules="보조 텍스트는 Body2/Caption에서만 사용" />
      <token key="theme.text.tertiary" value="Light #64748B / Dark #8390A6" usage="라벨/힌트" rules="정보 우선순위 낮은 영역에만" />
      <token key="theme.text.disabled" value="Light #94A3B8 / Dark #55657F" usage="disabled 텍스트" rules="disabled 상태에서만 사용" />
      <token key="theme.text.inverse" value="Light #FFFFFF / Dark #0B1220" usage="컬러 배경 위 텍스트" rules="컬러 배경 위는 inverse 고정(가독성 우선)" />
      <token key="theme.primary" value="Light #5B5EF5 / Dark #7C7FFF" usage="주요 CTA/강조/포커스 테마" rules="화면당 Primary CTA 1개 원칙" />
      <token key="theme.primary.hover" value="Light #4B4EF0 / Dark #6E71FF" usage="hover(포인터)" rules="모바일은 hover 미지원 → active로 매핑" />
      <token key="theme.primary.active" value="Light #3E41E6 / Dark #5E61FF" usage="pressed(터치)" rules="pressed 피드백은 120~160ms 내 시작" />
      <token key="theme.primary.focusRing" value="Light #A5B4FC / Dark #C7D2FE" usage="포커스 링" rules="2px ring + 2px offset 고정" />
      <token key="theme.secondary" value="Light #18B7A5 / Dark #2DD4BF" usage="보조 CTA/토글/상태 강조" rules="primary와 동시 노출 시 명도 대비 확보" />
      <token key="theme.accent" value="Light #FF8A4C / Dark #FFB38A" usage="하이라이트/이벤트 포인트" rules="에러(red)와 혼동 금지(동일 계열 금지)" />
      <token key="theme.info" value="Light #0284C7 / Dark #38BDF8" usage="안내/링크/정보 토스트" rules="링크는 색상 + 밑줄(색만으로 구분 금지)" />
      <token key="theme.success" value="Light #16A34A / Dark #22C55E" usage="성공/완료/스탬프" rules="성공 메시지는 1줄 요약 + 상세 선택" />
      <token key="theme.warning" value="Light #D97706 / Dark #F59E0B" usage="주의/리마인드" rules="경고는 행동 유도(CTA) 동반 권장" />
      <token key="theme.error" value="Light #DC2626 / Dark #F87171" usage="오류/검증 실패" rules="오류는 인풋 근처에 즉시 표시(토스트만 금지)" />
      <token key="theme.error.tint" value="Light #FEF2F2 / Dark #2A0F14" usage="오류 배경(약강조)" rules="배경 tint + 테두리/아이콘 동시 사용" />
      <token key="theme.scrim" value="rgba(2,6,23,0.60)" usage="모달/드로어 뒤 배경" rules="스크림 탭 닫기 허용(치명 알럿 제외)" />
      <token key="theme.shadowColor" value="rgba(2,6,23,0.14)" usage="그림자 공통" rules="컬러 그림자 금지(중립 그림자만)" />
      <token key="char.rato" value="#FBBF24" usage="라토 포인트/스탬프" rules="캐릭터 컬러는 UI 핵심 상태색(에러/성공) 대체 금지" />
      <token key="char.hodam" value="#34D399" usage="호담 포인트/스탬프" rules="캐릭터 컬러는 장식/가이드에 한정" />
    </table>

    <table id="1-1-neutral" title="뉴트럴 스케일(참조)" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="neutral.0" value="#FFFFFF" usage="surface 기준" rules="배경 전체에 광범위 사용 금지(카드/모달 위주)" />
      <token key="neutral.50" value="#F8FAFC" usage="surface.2 후보" rules="구획 분리에만" />
      <token key="neutral.100" value="#F1F5F9" usage="disabled bg" rules="클릭 영역과 혼동 주의" />
      <token key="neutral.200" value="#E2E8F0" usage="border/disabled" rules="1px 디바이더 기본" />
      <token key="neutral.400" value="#94A3B8" usage="placeholder/disabled text" rules="본문 텍스트로 사용 금지" />
      <token key="neutral.600" value="#475569" usage="secondary text" rules="캡션/메타 위주" />
      <token key="neutral.900" value="#0F172A" usage="primary text" rules="본문 기본" />
      <token key="neutral.950" value="#020617" usage="scrim 베이스" rules="텍스트/아이콘 직접 사용 금지" />
    </table>

    <table id="1-2" title="타이포그래피 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="font.family.base" value="Pretendard, Apple SD Gothic Neo, Roboto, Noto Sans KR, system-ui" usage="전역" rules="한글 가독성 우선, 전 화면 동일 패밀리" />
      <token key="font.family.mono" value="ui-monospace, SFMono-Regular, Menlo, Consolas" usage="코드/ID/디버그" rules="사용자 노출 최소화" />
      <token key="type.display" value="28px/36px/700" usage="홈 상단 핵심 문구" rules="1줄 초과 시 H1로 강등" />
      <token key="type.h1" value="24px/32px/700" usage="화면 타이틀" rules="타이틀은 2줄 제한" />
      <token key="type.h2" value="20px/28px/700" usage="섹션 제목" rules="섹션 간 간격 space.5 이상" />
      <token key="type.h3" value="18px/26px/600" usage="카드 타이틀" rules="카드 내 최대 2줄, 말줄임 허용" />
      <token key="type.body1" value="16px/24px/400" usage="본문 기본" rules="모바일 본문 최소 16px 고정" />
      <token key="type.body1.emph" value="16px/24px/600" usage="강조 본문" rules="굵기만으로 강조 시 과도 사용 금지" />
      <token key="type.body2" value="14px/22px/400" usage="보조 본문" rules="긴 문장에는 사용 금지(가독성↓)" />
      <token key="type.caption" value="12px/18px/400" usage="메타/라벨/힌트" rules="대비 4.5:1 미만이면 사용 금지" />
      <token key="type.overline" value="11px/16px/600" usage="칩/배지" rules="자간 0.02em, 올캡 금지(한글)" />
      <token key="type.number.tabular" value="font-feature: tabular-nums" usage="리포트/지표" rules="숫자 정렬 필수(표/카드)" />
    </table>

    <table id="1-3" title="Spacing / Sizing 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="space.scale" value="0, 4, 8, 12, 16, 20, 24, 32, 40, 48px" usage="margin/padding 전반" rules="4px 그리드 준수, 임의 값 금지" />
      <token key="touch.targetMin" value="44x44px" usage="모든 터치 영역" rules="아이콘만 있어도 44x44 보장(패딩으로 확장)" />
      <token key="icon.size.sm/md/lg" value="16/20/24px" usage="아이콘" rules="24px 기준(일관), 예외는 로딩 스피너(16px)" />
      <token key="divider.height" value="1px" usage="구분선" rules="시각적 소음 최소화(필요 구간만)" />
      <token key="safeArea.padTop" value="&gt;= 0px" usage="상단 안전영역" rules="노치/상태바 고려(플랫폼 API로 계산)" />
      <token key="safeArea.padBottom" value="&gt;= 0px" usage="하단 안전영역" rules="홈 인디케이터/제스처 영역 침범 금지" />
    </table>

    <table id="1-4" title="Radius 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="radius.sm" value="8px" usage="작은 칩/배지" rules="과도한 둥글림 금지(정보 밀도 유지)" />
      <token key="radius.md" value="12px" usage="인풋/토스트" rules="기본 라운드" />
      <token key="radius.lg" value="16px" usage="카드" rules="카드 기본" />
      <token key="radius.xl" value="20px" usage="모달" rules="모달/중요 컨테이너" />
      <token key="radius.pill" value="999px" usage="필/토글" rules="높이의 50% 원칙(완전 pill)" />
    </table>

    <table id="1-5" title="Shadow(Elevation) 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="shadow.0" value="none" usage="기본" rules="기본은 그림자 없이 border로 분리" />
      <token key="shadow.1" value="0 1px 2px rgba(2,6,23,0.06)" usage="카드 기본" rules="텍스트 대비 방해 금지(약하게)" />
      <token key="shadow.2" value="0 6px 18px rgba(2,6,23,0.10)" usage="모달/토스트" rules="오버레이만 사용(일반 카드 금지)" />
      <token key="shadow.3" value="0 14px 40px rgba(2,6,23,0.14)" usage="드로어/중요 오버레이" rules="필요 시에만(남발 금지)" />
    </table>

    <table id="1-6" title="Motion 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="motion.duration.fast" value="120ms" usage="pressed/미세 피드백" rules="즉시성 우선(100~160ms)" />
      <token key="motion.duration.base" value="200ms" usage="hover/포커스/토글" rules="기본 트랜지션" />
      <token key="motion.duration.slow" value="320ms" usage="모달/드로어 진입" rules="느려지면 400ms 초과 금지" />
      <token key="motion.easing.standard" value="cubic-bezier(0.2,0,0,1)" usage="대부분" rules="transform/opacity 중심" />
      <token key="motion.easing.emphasized" value="cubic-bezier(0.2,0,0,0.8)" usage="오버레이" rules="과장 애니메이션 금지" />
      <token key="motion.skeleton.shimmer" value="1200ms linear infinite" usage="로딩 스켈레톤" rules="prefers-reduced-motion 시 정지" />
    </table>

    <table id="1-7" title="Z-index 토큰" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <token key="z.base" value="0" usage="일반 컨텐츠" rules="z-index 남발 금지" />
      <token key="z.sticky" value="10" usage="상단 앱바/고정 요소" rules="sticky는 스크롤 컨텐츠와 충돌 금지" />
      <token key="z.scrim" value="20" usage="스크림" rules="스크림 위 클릭 차단" />
      <token key="z.modal" value="30" usage="모달" rules="포커스 트랩 필수" />
      <token key="z.toast" value="40" usage="토스트" rules="모달 위 토스트 금지(원칙)" />
      <token key="z.tooltip" value="50" usage="툴팁" rules="짧은 안내에만" />
    </table>
  </section>

  <section id="2" title="레이아웃 (Layout)">
    <table id="2-1" title="브레이크포인트 / 그리드 / 컨테이너" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <rule key="bp.xs" value="&lt;=359px" usage="소형 기기" rules="텍스트 줄바꿈/카드 1열 고정" />
      <rule key="bp.sm" value="360~389px" usage="기본 타깃" rules="디자인 기준 폭(기본)" />
      <rule key="bp.md" value="390~413px" usage="대다수 iPhone" rules="여백 증가 없이 콘텐츠 폭 확장" />
      <rule key="bp.lg" value="&gt;=414px" usage="대형 폰" rules="카드 최대폭 제한 권장" />
      <rule key="bp.tablet" value="&gt;=768px" usage="태블릿" rules="콘텐츠 maxWidth 적용(가독성)" />
      <rule key="layout.maxWidth" value="560px" usage="태블릿/웹 래핑" rules="중앙 정렬, 좌우 여백 자동" />
      <rule key="grid.columns.phone" value="4 cols" usage="폰" rules="실사용은 1열 레이아웃, 정렬 기준만 사용" />
      <rule key="grid.columns.tablet" value="8 cols" usage="태블릿" rules="2열 카드 가능(리포트/커머스)" />
      <rule key="grid.gutter" value="16px(phone) / 24px(tablet)" usage="카드/섹션 간격" rules="gutter는 일정 유지" />
      <rule key="container.padX" value="20px(phone) / 24px(tablet)" usage="화면 좌우 패딩" rules="좌우 패딩 16px 미만 금지" />
      <rule key="container.padTop" value="16px" usage="상단 여백" rules="상단 타이틀 영역 일관" />
      <rule key="container.padBottom" value="24px + safeArea" usage="하단 여백" rules="하단 탭/키보드 고려" />
    </table>

    <table id="2-2" title="스크롤 / 고정 영역 규칙" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <rule key="appBar.height" value="56px" usage="상단 앱바" rules="타이틀 1줄, 액션 아이콘은 최대 2개" />
      <rule key="tabBar.height" value="64px + safeArea" usage="하단 탭바" rules="탭 최소 3개~최대 5개 권장" />
      <rule key="fab.offsetBottom" value="16px + tabBar" usage="플로팅 버튼(선택)" rules="탭바/토스트와 겹침 금지" />
      <rule key="scroll.behavior" value="vertical" usage="기본 스크롤" rules="중첩 스크롤 최소화(한 화면 1 스크롤)" />
      <rule key="sticky.sectionHeader" value="top: appBar" usage="캘린더/리포트" rules="sticky는 1개까지만(성능)" />
      <rule key="keyboard.avoid" value="paddingBottom = imeInset" usage="입력 화면" rules="키보드로 CTA 가림 금지(필수)" />
    </table>
  </section>

  <section id="3" title="컴포넌트 규격 (Component Specs)">
    <note>공통 규칙: 모든 인터랙션은 touch.targetMin(44x44) 준수, 상태 변화는 motion.duration.base(200ms) 내 완료(오버레이는 slow(320ms)).</note>

    <component id="Button">
      <table id="3-1-1" title="기본 규격/변형" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Button.height.sm/md/lg" value="40/48/56px" usage="버튼 전체" rules="기본은 md(48)" />
        <property key="Button.padX.sm/md/lg" value="14/16/18px" usage="버튼 내부 여백" rules="텍스트 길어도 최소 12px 유지" />
        <property key="Button.radius" value="14px(md)" usage="버튼" rules="라운드는 radius 토큰만" />
        <property key="Button.gap" value="8px" usage="아이콘+텍스트" rules="아이콘 버튼도 gap 일관" />
        <property key="Button.iconSize" value="20px(sm) / 24px(md+)" usage="아이콘" rules="아이콘만 버튼도 동일" />
        <property key="Button.font" value="type.body1.emph" usage="버튼 라벨" rules="버튼 라벨은 2줄 금지(말줄임)" />
        <property key="Button.variant" value="Primary / Secondary / Ghost / Destructive" usage="전역" rules="화면당 Primary 1개, Destructive는 확인 모달 동반" />
      </table>

      <variant id="Primary" requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Button.Primary.default" value="bg #5B5EF5 / text #FFFFFF / shadow none" usage="메인 CTA" rules="CTA는 명확한 라벨(동사+목적어)" />
        <state name="hover" key="Button.Primary.hover" value="bg #4B4EF0" usage="포인터 환경" rules="모바일은 active로 통합" />
        <state name="active" key="Button.Primary.active" value="bg #3E41E6 / transform scale(0.98) / 120ms" usage="pressed" rules="레이아웃 시프트 금지(transform만)" />
        <state name="focus" key="Button.Primary.focus" value="ring 2px #A5B4FC + offset 2px" usage="키보드/보조기기" rules="포커스 링은 제거 금지" />
        <state name="disabled" key="Button.Primary.disabled" value="bg #E2E8F0 / text #94A3B8" usage="비활성" rules="opacity로만 처리 금지(색도 함께)" />
        <state name="loading" key="Button.Primary.loading" value="spinner 16px / interaction disabled" usage="비동기 처리" rules="로딩 중 중복 탭 방지(필수)" />
        <state name="error" key="Button.Primary.error" value="border 2px #DC2626 / shake 200ms" usage="실패 피드백" rules="오류 원인은 토스트/인라인로 설명 동반" />
      </variant>

      <variant id="Secondary" requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Button.Secondary.default" value="bg rgba(91,94,245,0.10) / text #3E41E6" usage="보조 CTA" rules="primary와 동시 노출 시 secondary는 약하게" />
        <state name="hover" key="Button.Secondary.hover" value="bg rgba(91,94,245,0.14)" usage="포인터" rules="hover 미지원 시 생략 가능" />
        <state name="active" key="Button.Secondary.active" value="bg rgba(91,94,245,0.18)" usage="pressed" rules="active는 항상 존재" />
        <state name="focus" key="Button.Secondary.focus" value="ring 2px #A5B4FC" usage="포커스" rules="동일 포커스 토큰" />
        <state name="disabled" key="Button.Secondary.disabled" value="bg #F1F5F9 / text #94A3B8" usage="비활성" rules="명도 대비 확보" />
        <state name="loading" key="Button.Secondary.loading" value="spinner 16px" usage="로딩" rules="라벨 유지(레이아웃 고정)" />
        <state name="error" key="Button.Secondary.error" value="border 2px #DC2626" usage="오류" rules="에러 시 primary로 바꾸지 말 것" />
      </variant>

      <variant id="Ghost" requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Button.Ghost.default" value="bg transparent / text #0F172A" usage="텍스트형 CTA" rules="클릭 영역은 44x44 확보" />
        <state name="hover" key="Button.Ghost.hover" value="bg rgba(2,6,23,0.06)" usage="포인터" rules="과도한 하이라이트 금지" />
        <state name="active" key="Button.Ghost.active" value="bg rgba(2,6,23,0.10)" usage="pressed" rules="텍스트만 변화 금지(배경 포함)" />
        <state name="focus" key="Button.Ghost.focus" value="ring 2px #A5B4FC" usage="포커스" rules="" />
        <state name="disabled" key="Button.Ghost.disabled" value="text #94A3B8" usage="비활성" rules="배경 투명 유지" />
        <state name="loading" key="Button.Ghost.loading" value="spinner 16px" usage="로딩" rules="" />
        <state name="error" key="Button.Ghost.error" value="text #DC2626" usage="오류" rules="파괴적 액션과 구분 필요" />
      </variant>

      <variant id="Destructive" requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Button.Destructive.default" value="bg #DC2626 / text #FFFFFF" usage="삭제/해지" rules="1단계 확인(모달) 필수" />
        <state name="hover" key="Button.Destructive.hover" value="bg #B91C1C" usage="포인터" rules="" />
        <state name="active" key="Button.Destructive.active" value="bg #991B1B" usage="pressed" rules="" />
        <state name="focus" key="Button.Destructive.focus" value="ring 2px #FCA5A5" usage="포커스" rules="" />
        <state name="disabled" key="Button.Destructive.disabled" value="bg #FEE2E2 / text #F87171" usage="비활성" rules="" />
        <state name="loading" key="Button.Destructive.loading" value="spinner 16px" usage="로딩" rules="" />
        <state name="error" key="Button.Destructive.error" value="border 2px #7F1D1D" usage="오류" rules="실패 사유 명시" />
      </variant>
    </component>

    <component id="Input" title="Input (Text Field)">
      <table id="3-2-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Input.height" value="48px" usage="단일행 입력" rules="iOS/Android 동일 높이 유지" />
        <property key="Input.padX" value="14px" usage="내부 여백" rules="좌우 아이콘 사용 시 padding 보정" />
        <property key="Input.radius" value="12px" usage="입력 테두리" rules="radius 토큰만" />
        <property key="Input.border" value="1px #E2E8F0" usage="기본" rules="border로 영역 명확화(가독성)" />
        <property key="Input.bg" value="#FFFFFF" usage="기본" rules="다크모드 시 theme.surface.1 사용" />
        <property key="Input.font" value="type.body1" usage="입력 텍스트" rules="입력값은 secondary 색 금지" />
        <property key="Input.placeholder" value="#94A3B8" usage="placeholder" rules="placeholder는 값과 시각적으로 확실히 구분" />
        <property key="Input.helperGap" value="8px" usage="helper/error 텍스트" rules="helper는 항상 인풋 아래 고정" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Input.default" value="border #E2E8F0 / text #0F172A" usage="기본" rules="label(상단) + helper(하단) 구조 권장" />
        <state name="hover" key="Input.hover" value="border #CBD5E1" usage="포인터" rules="모바일은 생략 가능" />
        <state name="active" key="Input.active" value="border #94A3B8" usage="터치 중" rules="터치 중에도 레이아웃 변화 금지" />
        <state name="focus" key="Input.focus" value="border #5B5EF5 + ring 2px #A5B4FC" usage="포커스" rules="포커스 링 제거 금지" />
        <state name="disabled" key="Input.disabled" value="bg #F1F5F9 / text #94A3B8 / border #E2E8F0" usage="비활성" rules="disabled는 편집/클리어 모두 비활성" />
        <state name="loading" key="Input.loading" value="rightSpinner 16px / disabled" usage="로딩" rules="입력 중 로딩은 지양(불가피 시 read-only)" />
        <state name="error" key="Input.error" value="border #DC2626 + ring 2px #FCA5A5 / helper #DC2626" usage="검증 실패" rules="에러 문구는 해결 행동 포함(예: “8자 이상”)" />
      </states>
    </component>

    <component id="Textarea" title="Textarea (멀티라인)">
      <table id="3-3" title="규격/상태" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Textarea.minHeight" value="120px" usage="고민 입력/메모" rules="최소 3줄(가이드 텍스트 포함)" />
        <property key="Textarea.pad" value="14px" usage="내부 여백" rules="상단 패딩 동일" />
        <property key="Textarea.radius" value="12px" usage="기본" rules="" />
        <state name="default" key="Textarea.default" value="Input.default 동일" usage="기본" rules="Input 상태 규칙을 그대로 상속" />
        <state name="hover" key="Textarea.hover" value="Input.hover 동일" usage="포인터" rules="" />
        <state name="active" key="Textarea.active" value="Input.active 동일" usage="pressed" rules="" />
        <state name="focus" key="Textarea.focus" value="Input.focus 동일" usage="포커스" rules="" />
        <state name="disabled" key="Textarea.disabled" value="Input.disabled 동일" usage="비활성" rules="" />
        <state name="loading" key="Textarea.loading" value="Input.loading 동일" usage="로딩" rules="" />
        <state name="error" key="Textarea.error" value="Input.error 동일" usage="오류" rules="" />
      </table>
    </component>

    <component id="Card">
      <table id="3-4-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Card.pad" value="16px" usage="기본 카드" rules="카드 내부 요소 간격은 space.3(12) 기준" />
        <property key="Card.radius" value="16px" usage="카드" rules="" />
        <property key="Card.bg" value="theme.surface.1" usage="카드 배경" rules="" />
        <property key="Card.border" value="1px #E2E8F0" usage="구분" rules="border 우선, shadow는 최소" />
        <property key="Card.shadow" value="shadow.1" usage="기본" rules="리스트 카드에는 shadow 생략 가능" />
        <property key="Card.headerGap" value="12px" usage="타이틀-본문" rules="타이틀은 type.h3 권장" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Card.default" value="border #E2E8F0 / shadow.1" usage="일반" rules="카드 전체가 클릭이면 cursor-pointer(웹)" />
        <state name="hover" key="Card.hover" value="border #CBD5E1 / shadow.2" usage="포인터" rules="hover로 레이아웃 밀림 금지" />
        <state name="active" key="Card.active" value="shadow.1 / bg theme.surface.2" usage="pressed" rules="pressed 시 즉각 피드백" />
        <state name="focus" key="Card.focus" value="ring 2px #A5B4FC" usage="포커스" rules="키보드 탐색 가능 시 적용" />
        <state name="disabled" key="Card.disabled" value="opacity 0.6 + text disabled" usage="비활성" rules="disabled는 클릭/탭 완전 차단" />
        <state name="loading" key="Card.loading" value="skeleton 1200ms" usage="로딩" rules="스켈레톤은 실제 레이아웃과 동일" />
        <state name="error" key="Card.error" value="border #DC2626 / bg #FEF2F2" usage="오류" rules="오류 카드는 복구 CTA 제공" />
      </states>
    </component>

    <component id="Modal" title="Modal (센터 모달/알럿)">
      <table id="3-5-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Modal.maxWidth" value="420px" usage="태블릿/웹" rules="폰은 width: 100% - 48px" />
        <property key="Modal.margin" value="24px" usage="외곽 여백" rules="가장자리 붙음 금지" />
        <property key="Modal.radius" value="20px" usage="컨테이너" rules="" />
        <property key="Modal.pad" value="20px" usage="내부" rules="타이틀/본문/버튼 간격 유지" />
        <property key="Modal.scrim" value="rgba(2,6,23,0.60)" usage="배경" rules="치명 알럿만 스크림 탭 닫기 금지" />
        <property key="Modal.enter" value="opacity+scale / 200ms / easing.standard" usage="등장" rules="prefers-reduced-motion 시 fade만" />
        <property key="Modal.closeHitArea" value="44x44px" usage="닫기 버튼" rules="아이콘만 있어도 히트영역 확보" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Modal.default" value="z.modal / focusTrap on" usage="기본" rules="첫 포커스는 타이틀 또는 첫 입력" />
        <state name="hover" key="Modal.hover" value="closeIcon bg rgba(2,6,23,0.06)" usage="포인터" rules="모바일은 생략 가능" />
        <state name="active" key="Modal.active" value="closeIcon bg rgba(2,6,23,0.10)" usage="pressed" rules="" />
        <state name="focus" key="Modal.focus" value="outline 2px #A5B4FC" usage="접근성" rules="탭 순서는 시각 순서와 동일" />
        <state name="disabled" key="Modal.disabled" value="dismiss disabled" usage="결제/처리 중" rules="처리 중 이탈 방지(필요 시)" />
        <state name="loading" key="Modal.loading" value="content disabled + spinner 24px" usage="로딩" rules="버튼 로딩과 중복 사용 금지(하나만)" />
        <state name="error" key="Modal.error" value="error banner + retry CTA" usage="실패" rules="에러는 “원인+다음 행동” 포함" />
      </states>
    </component>

    <component id="Drawer" title="Drawer (Bottom Sheet)">
      <table id="3-6-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Drawer.maxHeight" value="90vh" usage="바텀시트" rules="상단 상태바 침범 금지" />
        <property key="Drawer.radiusTop" value="24px" usage="상단 라운드" rules="하단은 0 유지" />
        <property key="Drawer.handle" value="36x4px / radius 999px" usage="드래그 핸들" rules="접근성: 닫기 버튼도 제공" />
        <property key="Drawer.pad" value="16px" usage="내부" rules="리스트는 8/12 간격 사용" />
        <property key="Drawer.enter" value="translateY / 240ms / easing.standard" usage="등장" rules="" />
        <property key="Drawer.scrim" value="rgba(2,6,23,0.60)" usage="배경" rules="스크림 탭 닫기 기본 허용" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Drawer.default" value="z.modal / drag enabled" usage="기본" rules="드래그 닫기 + 버튼 닫기 동시 제공" />
        <state name="hover" key="Drawer.hover" value="handle opacity 1.0" usage="포인터" rules="모바일 생략 가능" />
        <state name="active" key="Drawer.active" value="handle opacity 0.7" usage="드래그 중" rules="드래그 중 내부 스크롤 충돌 최소화" />
        <state name="focus" key="Drawer.focus" value="focusTrap on" usage="접근성" rules="첫 포커스는 헤더/첫 항목" />
        <state name="disabled" key="Drawer.disabled" value="dismiss disabled" usage="처리 중" rules="" />
        <state name="loading" key="Drawer.loading" value="skeleton/Spinner" usage="로딩" rules="" />
        <state name="error" key="Drawer.error" value="error banner + retry" usage="오류" rules="" />
      </states>
    </component>

    <component id="Toast" title="Toast (in-app 알림)">
      <table id="3-7-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Toast.position" value="bottom: 16px + tabBar" usage="전역" rules="하단 탭/키보드와 겹침 금지" />
        <property key="Toast.maxWidth" value="560px" usage="태블릿" rules="중앙 정렬" />
        <property key="Toast.radius" value="14px" usage="토스트" rules="" />
        <property key="Toast.pad" value="12px 14px" usage="내부" rules="아이콘(20px) + 텍스트 2줄까지" />
        <property key="Toast.shadow" value="shadow.2" usage="부유" rules="" />
        <property key="Toast.duration" value="3500ms" usage="자동 닫힘" rules="오류는 5000ms까지 허용" />
        <property key="Toast.actionMin" value="44x44px" usage="액션 버튼" rules="액션은 1개만(“보기/재시도”)" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Toast.default" value="bg theme.surface.1 / text theme.text.primary" usage="기본" rules="정보 과다 금지(한 문장)" />
        <state name="hover" key="Toast.hover" value="bg theme.surface.2" usage="포인터" rules="" />
        <state name="active" key="Toast.active" value="bg theme.surface.2" usage="pressed" rules="" />
        <state name="focus" key="Toast.focus" value="ring 2px #A5B4FC" usage="키보드" rules="액션 버튼이 있으면 포커스 가능" />
        <state name="disabled" key="Toast.disabled" value="opacity 0.6" usage="비활성" rules="보통 사용하지 않음(필요 시)" />
        <state name="loading" key="Toast.loading" value="leftSpinner 16px" usage="처리 중" rules="로딩 토스트는 1개만" />
        <state name="error" key="Toast.error" value="bg #FEF2F2 / text #7F1D1D / icon #DC2626" usage="오류" rules="에러 토스트는 인라인 에러 대체 불가" />
      </states>

      <types>
        <type key="Toast.success" value="bg #F0FDF4 / text #14532D / icon #16A34A" usage="성공" rules="성공은 짧게(확인 불필요)" />
        <type key="Toast.warning" value="bg #FFFBEB / text #7C2D12 / icon #D97706" usage="주의" rules="사용자 행동이 필요한 경우만" />
        <type key="Toast.info" value="bg #EFF6FF / text #1E3A8A / icon #0284C7" usage="안내" rules="링크 포함 시 밑줄 표시" />
      </types>
    </component>

    <component id="Table" title="Table (리포트/구독/내역)">
      <table id="3-8-1" title="기본 규격" columns="항목|값(HEX·px·ms)|사용처|규칙">
        <property key="Table.container" value="Card 스타일( radius 16px / border 1px )" usage="월간 리포트" rules="모바일은 표+가로스크롤 대신 요약 카드 우선" />
        <property key="Table.headerHeight" value="44px" usage="헤더" rules="헤더는 sticky 가능(1개만)" />
        <property key="Table.rowHeight" value="52px" usage="행" rules="터치 타겟 44px 유지" />
        <property key="Table.cellPadX" value="12px" usage="셀" rules="숫자 우측 정렬, 텍스트 좌측" />
        <property key="Table.divider" value="1px #E2E8F0" usage="구분선" rules="행 구분은 divider 우선" />
        <property key="Table.emptyStatePad" value="24px" usage="빈 상태" rules="“데이터 없음” + 다음 행동 제공" />
      </table>

      <states requiredStates="default hover active focus disabled loading error">
        <state name="default" key="Table.default" value="bg theme.surface.1 / text primary" usage="기본" rules="2줄 텍스트 금지(말줄임)" />
        <state name="hover" key="Table.hover" value="bg theme.surface.2" usage="포인터" rules="웹/태블릿에서만 적용" />
        <state name="active" key="Table.active" value="bg rgba(91,94,245,0.10)" usage="선택/pressed" rules="선택 상태는 색+아이콘 병행" />
        <state name="focus" key="Table.focus" value="ring 2px #A5B4FC" usage="키보드" rules="셀 포커스 이동 시 outline 필수" />
        <state name="disabled" key="Table.disabled" value="opacity 0.6" usage="비활성 행" rules="클릭 차단 + 보조 설명 제공" />
        <state name="loading" key="Table.loading" value="row skeleton 1200ms" usage="로딩" rules="스켈레톤 행 수는 6~8 고정" />
        <state name="error" key="Table.error" value="bg #FEF2F2 / borderLeft 4px #DC2626" usage="오류 행" rules="오류 원인/재시도 액션 제공" />
      </states>
    </component>
  </section>

  <section id="4" title="핵심 화면 패턴(플로우 기준 UI 규칙)">
    <table id="4-1" title="화면 패턴" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <pattern key="Onboarding.stepper" value="dots 8px / gap 6px" usage="초기 진단" rules="총 3~5문항: 한 화면 한 문항(인지부하↓)" />
      <pattern key="Onboarding.choiceCard" value="Card( pad 16 / radius 16 )" usage="객관식 선택" rules="선택 시 active 배경 + 체크 아이콘(색만 금지)" />
      <pattern key="Character.guideBubble" value="radius 16px / pad 12px / max 2 lines" usage="라토/호담 가이드" rules="말풍선 텍스트는 2줄, 행동 유도 1개" />
      <pattern key="Calendar.header" value="type.h2 + statusChip" usage="기세 캘린더 상단" rules="“오늘의 기운”은 최대 2줄, 더보기로 확장" />
      <pattern key="Calendar.dayCell" value="44x44px" usage="날짜 셀" rules="날짜 셀 터치 44x44 고정" />
      <pattern key="Calendar.stamp" value="24x24px / pop 200ms" usage="미션 완료 스탬프" rules="스탬프는 날짜 숫자 가림 금지(우하단 배치)" />
      <pattern key="Chat.bubble.user" value="bg #5B5EF5 / text #FFF / radius 18px" usage="유저 메시지" rules="길면 자동 줄바꿈, 최대 폭 78%" />
      <pattern key="Chat.bubble.ai" value="bg theme.surface.2 / text primary / radius 18px" usage="AI 답변" rules="답변 하단에 “참고/주의” 디스클레이머 영역 고정" />
      <pattern key="Chat.typing" value="3 dots / 1200ms" usage="생성 중" rules="로딩은 텍스트 스트리밍/타이핑 중 1개만" />
      <pattern key="Paywall.planCard" value="Card + 비교표(Table)" usage="구독 안내" rules="가격/혜택은 3개 항목 이내로 요약" />
      <pattern key="Report.kpiCard" value="Card / number tabular" usage="월간 리포트" rules="KPI는 3~5개, 해석 문장 1개 포함" />
    </table>
  </section>

  <section id="5" title="접근성(A11y) 체크리스트">
    <table id="5-1" title="A11y" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <check item="색 대비(본문)" value="&gt;= 4.5:1" usage="전체 텍스트" rules="본문/라벨은 4.5:1 미만 금지" />
      <check item="색 대비(큰 텍스트)" value="&gt;= 3:1" usage="18px+/굵게" rules="큰 텍스트만 완화 허용" />
      <check item="터치 타겟" value="&gt;=44x44px" usage="버튼/아이콘" rules="아이콘만 있어도 패딩 확장" />
      <check item="포커스 표시" value="ring 2px" usage="키보드/보조기기" rules="포커스 링 제거 금지" />
      <check item="포커스 순서" value="시각 순서 동일" usage="폼/모달" rules="모달은 focus trap 필수" />
      <check item="스크린리더 라벨" value="aria-label/접근성Label" usage="아이콘 버튼" rules="아이콘-only는 반드시 라벨 제공" />
      <check item="폼 라벨" value="label + helper" usage="Input/Textarea" rules="placeholder를 라벨 대체로 쓰지 말 것" />
      <check item="동작의 중복 제공" value="제스처+버튼" usage="드로어/스와이프" rules="스와이프 닫기만 제공 금지" />
      <check item="모션 감소" value="reduced-motion" usage="애니메이션" rules="reduced-motion 시 shimmer/과한 이동 비활성" />
      <check item="오류 전달" value="색+텍스트+아이콘" usage="검증/실패" rules="색만으로 오류 표시 금지" />
    </table>
  </section>

  <section id="6" title="UI QA 체크리스트">
    <table id="6-1" title="UI QA" columns="항목|값(HEX·px·ms)|사용처|규칙">
      <check item="한 화면 한 CTA" value="Primary 1개" usage="주요 화면" rules="Primary CTA 남발 금지" />
      <check item="상태 전부 구현" value="default/hover/active/focus/disabled/loading/error" usage="컴포넌트" rules="상태 누락 시 QA 불합격" />
      <check item="로딩 중 중복 액션 방지" value="disabled + spinner" usage="버튼/폼" rules="중복 요청 방지(필수)" />
      <check item="에러 메시지 위치" value="인풋 근처" usage="폼" rules="토스트만으로 대체 금지" />
      <check item="안전영역" value="safeArea 적용" usage="상/하단" rules="노치/홈바 가림 금지" />
      <check item="키보드 대응" value="IME inset" usage="입력 화면" rules="CTA/인풋 가림 금지" />
      <check item="스크롤 충돌" value="1 scroll" usage="화면" rules="중첩 스크롤 최소화" />
      <check item="텍스트 줄바꿈" value="타이틀 2줄" usage="카드/헤더" rules="오버플로 시 말줄임/더보기 제공" />
      <check item="다크모드" value="색 토큰 매핑" usage="전역" rules="다크에서 border/텍스트 대비 확인" />
      <check item="성능" value="skeleton" usage="리스트/캘린더" rules="초기 로딩 스켈레톤, 레이아웃 점프 금지" />
      <check item="아이콘 일관성" value="24px grid" usage="전역" rules="이모지 아이콘 금지, 한 세트(Lucide 등) 고정" />
      <check item="토스트 남발 금지" value="중요만" usage="전역" rules="성공 토스트는 생략 가능(필요 시만)" />
    </table>
  </section>

  <section id="Assumptions" title="가정(Assumptions)">
    <assumptions>
      <assumption>단위 px는 디자인 기준 단위이며 구현 시 React Native dp/iOS pt/Flutter logical pixel에 1:1 매핑을 가정함.</assumption>
      <assumption>기본 테마는 Light, Dark는 시스템 설정 연동(optional)으로 구현 가능하도록 토큰을 함께 명시함.</assumption>
      <assumption>아이콘은 24px 그리드의 단일 세트(Lucide/Heroicons 등) 사용을 가정함(이모지 아이콘 미사용).</assumption>
      <assumption>캘린더/리포트는 모바일에서 표(Table)보다 요약 카드 + 필요 시 상세 표 패턴을 우선 적용하는 것을 가정함.</assumption>
    </assumptions>
  </section>
</uiuxSpecification>
```
