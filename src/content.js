export const content = {
  brand: 'TradeMind',
  navLabel: '주요 섹션',
  nav: [
    { label: '매매 습관', href: '#habits' },
    { label: '도움 받는 방법', href: '#solution' },
    { label: '이용 흐름', href: '#process' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '대기자 등록', href: '#waitlist' },
  ],
  theme: {
    darkLabel: '다크모드 켜기',
    lightLabel: '라이트모드 켜기',
  },
  hero: {
    eyebrow: 'TRADEMIND',
    title: '반복되는 매매, 이제 기록으로 돌아보세요.',
    description: '충동 매매부터 늦은 손절까지, 내 매매 패턴을 데이터로 확인해보세요.',
    link: '내 매매 습관 살펴보기',
    chartLabel: '복기 포인트',
    chartCount: '+4',
  },
  habits: {
    id: 'habits',
    title: '혹시 이런 매매를 반복하고 있나요?',
    description: '매매를 마치고 나면 아쉬운데, 무엇을 돌아봐야 할지 막막할 때가 있어요.',
    cards: [
      {
        title: '충동 매매',
        description: '계획보다 감정이 앞서 매수하거나 매도해요.',
        icon: '01',
      },
      {
        title: '물타기',
        description: '손실을 만회하려다 같은 종목을 더 사게 돼요.',
        icon: '02',
      },
      {
        title: '잦은 단타',
        description: '사고파는 일이 잦아지지만, 이유를 기록하진 않아요.',
        icon: '03',
      },
      {
        title: '늦은 손절',
        description: '손실을 정리할 시점을 놓치곤 해요.',
        icon: '04',
      },
    ],
  },
  solution: {
    id: 'solution',
    title: '매매 기록에서 반복되는 패턴을 찾아요.',
    description: '기억에만 의존하지 않고, 매매 기록을 바탕으로 내 습관을 돌아볼 수 있도록 돕습니다.',
    cards: [
      {
        title: '매매 습관 분석',
        description: '어떤 매매 행동이 반복되는지 살펴봐요.',
        icon: 'chart',
      },
      {
        title: '손실 패턴 분석',
        description: '손실이 생기는 매매 패턴을 확인해요.',
        icon: 'loss',
      },
      {
        title: '복기 리포트와 대시보드',
        description: '분석 결과를 보고 다음 복기에 활용해요.',
        icon: 'report',
      },
    ],
  },
  process: {
    id: 'process',
    title: '기록을 모으고, 패턴을 살펴보고, 복기해요.',
    steps: [
      {
        title: '매매 기록 모으기',
        description: '매매 기록을 바탕으로 분석을 준비해요.',
      },
      {
        title: 'AI로 패턴 분석하기',
        description: '매매 습관과 손실 패턴을 살펴봐요.',
      },
      {
        title: '결과 확인하고 복기하기',
        description: '대시보드와 맞춤 복기 리포트로 결과를 확인해요.',
      },
    ],
    notice:
      '증권사 계좌 연동을 통한 자동 기록 수집은 정식 제휴와 사용자 동의를 전제로 준비 중인 계획입니다.',
  },
  faq: {
    id: 'faq',
    title: '자주 묻는 질문',
    items: [
      {
        question: 'TradeMind는 어떤 서비스를 제공하나요?',
        answer:
          '매매 기록을 바탕으로 반복되는 매매 습관과 손실 패턴을 확인하고, 복기에 활용할 수 있는 리포트와 대시보드를 제공하는 것을 목표로 합니다.',
      },
      {
        question: '증권사 계좌를 연동해야 하나요?',
        answer:
          '아니요. 계좌 연동은 정식 제휴와 사용자 동의가 필요한 계획이며, 현재는 매매 기록을 모아 분석하는 이용 흐름을 준비하고 있습니다.',
      },
      {
        question: '출시는 언제 진행되나요?',
        answer:
          '구체적인 출시 일정은 준비 상황에 따라 안내될 예정입니다. 이메일을 남겨 두시면 출시 소식을 가장 먼저 받아볼 수 있습니다.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    title: '출시 소식과 함께 미리 신청해보세요.',
    description: '이메일을 남기면 TradeMind의 출시 소식을 받아볼 수 있어요.',
    placeholder: '이메일 주소',
    ariaLabel: '이메일 주소',
    button: '등록하기',
    error: '올바른 이메일 형식으로 입력해주세요.',
    done: '대기자 등록이 완료되었습니다.',
    countPrefix: '이 브라우저에서 등록된 대기자:',
    countSuffix: '명',
  },
  launch: {
    id: 'launch',
    title: '내 매매 습관을 돌아볼 준비, 이메일로 시작해보세요.',
    description: '이메일을 남기면 TradeMind의 출시 소식을 받아볼 수 있어요.',
  },
  footer: 'TradeMind',
}
