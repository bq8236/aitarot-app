
import { TarotCard, Sephiroth, Language } from './types';

export const SUPPORTED_LANGUAGES: { code: Language; name: string; flag: string }[] = [
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

export const UI_TRANSLATIONS: Record<Language, any> = {
  ko: {
    title: '수요 AI타로',
    subtitle: '심연의 거울을 통해 당신의 길을 찾으세요',
    dailyFortune: '오늘의 운세',
    dailyFortuneDesc: '신비로운 세 장의 카드로 당신의 오늘을 관통하는 흐름을 분석합니다.',
    getProphecy: '운명의 계시 받기',
    shuffling: '셔플 중',
    shufflingDesc: '우주의 흐름이 당신의 질문에 답하고 있습니다',
    encyclopedia: '타로 백과사전',
    treeOfLife: '생명의 나무',
    temple: '교감의 신전',
    promo: {
      collectSeal: '오늘의 신성한 인장을 받으세요',
      checkLibrary: '새로운 지혜가 도서관에 도착했습니다',
      soulsGathered: '명의 영혼이 함께하고 있습니다',
      yourRank: '당신의 영적 등급',
      seals: '개의 인장'
    },
    back: '메인으로 돌아가기',
    interpretationRequest: '신성한 해석 요청하기',
    repick: '다시 뽑기',
    home: '메인으로',
    loading: '운명의 실타래를 푸는 중...',
    attendance: '성소의 기록',
    guestbook: '영혼의 대화',
    library: '지혜의 도서관',
    scannedCard: '식별된 카드',
    yourCard: '당신의 사진',
    categories: {
      experience: '경험 공유',
      research: '타로 연구',
      comfort: '영혼의 위안'
    },
    spreads: {
      single: '한 장 뽑기',
      triple: '3장 스프레드',
      eitherOr: '양자택일',
      penta: '5장 스프레드',
      celtic: '캘틱 크로스'
    },
    positions: {
      single: ['오늘의 조언'],
      triple: ['과거', '현재', '미래'],
      penta: ['과거', '현재', '미래', '조언', '결과'],
      eitherOr: ['현재 상태', 'A의 과정', 'A의 결과', 'B의 과정', 'B의 결과'],
      celtic: ['현재 상황', '장애물', '잠재의식', '과거', '목표와 이상', '가까운 미래', '나의 태도', '주변 환경', '희망과 공포', '최종 결과']
    }
  },
  en: {
    title: 'Wednesday AI Tarot',
    subtitle: 'Find your path through the mirror of the abyss',
    dailyFortune: 'Daily Fortune',
    dailyFortuneDesc: 'Analyze the flow of your day with three mysterious cards.',
    getProphecy: 'Receive Prophecy',
    shuffling: 'SHUFFLING',
    shufflingDesc: 'The universe is answering your question',
    encyclopedia: 'Encyclopedia',
    treeOfLife: 'Tree of Life',
    temple: 'Temple of Communion',
    promo: {
      collectSeal: "Receive today's divine seal",
      checkLibrary: "New wisdom has arrived in the library",
      soulsGathered: "souls are gathered here",
      yourRank: "Your Spiritual Rank",
      seals: "Seals"
    },
    back: 'Back to Main',
    interpretationRequest: 'Request Divine Interpretation',
    repick: 'Draw Again',
    home: 'Home',
    loading: 'Unraveling the threads of fate...',
    attendance: 'Daily Check-in',
    guestbook: 'Soul Dialogue',
    library: 'Library of Wisdom',
    scannedCard: 'Identified Card',
    yourCard: 'Your Photo',
    categories: {
      experience: 'Experience',
      research: 'Research',
      comfort: 'Comfort'
    },
    spreads: {
      single: 'Single Card',
      triple: '3-Card Spread',
      eitherOr: 'Either/Or',
      penta: '5-Card Spread',
      celtic: 'Celtic Cross'
    },
    positions: {
      single: ["Today's Advice"],
      triple: ['Past', 'Present', 'Future'],
      penta: ['Past', 'Present', 'Future', 'Advice', 'Result'],
      eitherOr: ['Current State', 'A Process', 'A Result', 'B Process', 'B Result'],
      celtic: ['Present', 'Challenge', 'Subconscious', 'Past', 'Goals', 'Near Future', 'Attitude', 'Environment', 'Hopes/Fears', 'Outcome']
    }
  },
  fr: {
    title: 'Tarot AI du Mercredi',
    subtitle: 'Trouvez votre chemin à travers le miroir de l\'abîme',
    dailyFortune: 'Horoscope du Jour',
    dailyFortuneDesc: 'Analysez le flux de votre journée avec trois cartes mystérieuses.',
    getProphecy: 'Recevoir la Prophétie',
    shuffling: 'MÉLANGE',
    shufflingDesc: 'L\'univers répond à votre question',
    encyclopedia: 'Encyclopédie',
    treeOfLife: 'Arbre de Vie',
    temple: 'Temple de Communion',
    promo: {
      collectSeal: "Recevez le sceau div인 d'aujourd'hui",
      checkLibrary: "Une nouvelle sagesse est arrivée à la bibliothèque",
      soulsGathered: "âmes sont réunies ici",
      yourRank: "Votre rang spirituel",
      seals: "Sceaux"
    },
    back: 'Retour au menu',
    interpretationRequest: 'Demander l\'interprétation divine',
    repick: 'Tirer à nouveau',
    home: 'Accueil',
    loading: 'Démêler les fils du destin...',
    attendance: 'Présence',
    guestbook: 'Dialogue de l\'âme',
    library: 'Bibliothèque de Sagesse',
    scannedCard: 'Carte Identifiée',
    yourCard: 'Votre Photo',
    categories: {
      experience: 'Expérience',
      research: 'Recherche',
      comfort: 'Réconfort'
    },
    spreads: {
      single: 'Carte Unique',
      triple: 'Tirage 3 Cartes',
      eitherOr: 'L\'un ou l\'autre',
      penta: 'Tirage 5 Cartes',
      celtic: 'Croix Celtique'
    },
    positions: {
      single: ["Conseil du jour"],
      triple: ['Passé', 'Présent', 'Futur'],
      penta: ['Passé', 'Présent', 'Futur', 'Conseil', 'Résultat'],
      eitherOr: ['État actuel', 'Processus A', 'Résultat A', 'Processus B', 'Résultat B'],
      celtic: ['Présent', 'Défi', 'Inconscient', 'Passé', 'Objectifs', 'Futur proche', 'Attitude', 'Environnement', 'Espoirs/Peurs', 'Résultat']
    }
  },
  de: {
    title: 'Mittwoch AI Tarot',
    subtitle: 'Finden Sie Ihren Weg durch den Spiegel des Abgrunds',
    dailyFortune: 'Tageshoroskop',
    dailyFortuneDesc: 'Analysieren Sie den Fluss Ihres Tages mit drei geheimnisvollen Karten.',
    getProphecy: 'Prophezeiung erhalten',
    shuffling: 'MISCHEN',
    shufflingDesc: 'Das Universum beantwortet Ihre Frage',
    encyclopedia: 'Enzyklopädie',
    treeOfLife: 'Baum des Lebens',
    temple: 'Tempel der Gemeinschaft',
    promo: {
      collectSeal: "Erhalten Sie heute Ihr göttliches Siegel",
      checkLibrary: "Neue Weisheit ist in der Bibliothek eingetroffen",
      soulsGathered: "Seelen sind hier versammelt",
      yourRank: "Ihr spiritueller Rang",
      seals: "Siegel"
    },
    back: 'Zurück zum Hauptmenü',
    interpretationRequest: 'Göttliche Interpretation anfordern',
    repick: 'Neu ziehen',
    home: 'Home',
    loading: 'Schicksalsfäden entwirren...',
    attendance: 'Anwesenheit',
    guestbook: 'Seelendialog',
    library: 'Bibliothek der Weisheit',
    scannedCard: 'Identifizierte Karte',
    yourCard: 'Ihr Foto',
    categories: {
      experience: 'Erfahrung',
      research: 'Forschung',
      comfort: 'Trost'
    },
    spreads: {
      single: 'Einzelkarte',
      triple: '3-Karten-Legung',
      eitherOr: 'Entweder/Oder',
      penta: '5-Karten-Legung',
      celtic: 'Keltisches Kreuz'
    },
    positions: {
      single: ["Heutiger Rat"],
      triple: ['Vergangenheit', 'Gegenwart', 'Zukunft'],
      penta: ['Vergangenheit', 'Gegenwart', 'Zukunft', 'Rat', 'Ergebnis'],
      eitherOr: ['Status Quo', 'Prozess A', 'Ergebnis A', 'Prozess B', 'Ergebnis B'],
      celtic: ['Gegenwart', 'Herausforderung', 'Unterbewusstsein', 'Vergangenheit', 'Ziele', 'Nahe Zukunft', 'Einstellung', 'Umgebung', 'Hoffnung/Angst', 'Ergebnis']
    }
  },
  ar: {
    title: 'تاروت الأربعاء بالذكاء الاصطناعي',
    subtitle: 'جد طريقك من خلال مرآة الهاوية',
    dailyFortune: 'طالع اليوم',
    dailyFortuneDesc: 'حلل تدفق يومك من خلال ثلاث بطاقات غامضة.',
    getProphecy: 'تلقي النبوءة',
    shuffling: 'جارٍ الخلط',
    shufflingDesc: 'الكون يجيب على سؤالك',
    encyclopedia: 'الموسوعة',
    treeOfLife: 'شجرة الحياة',
    temple: 'معبد التواصل',
    promo: {
      collectSeal: "استلم ختمك الإلهي اليوم",
      checkLibrary: "وصلت حكمة جديدة إلى المكتبة",
      soulsGathered: "من الأرواح مجتمعة هنا",
      yourRank: "رتبتك الروحية",
      seals: "أختام"
    },
    back: 'العودة للرئيسية',
    interpretationRequest: 'طلب التفسير الإلهي',
    repick: 'سحب مرة أخرى',
    home: 'الرئيسية',
    loading: 'جارٍ فك خيوط القدر...',
    attendance: 'تسجيل الحضور',
    guestbook: 'حوار الروح',
    library: 'مكتبة الحكمة',
    scannedCard: 'البطاقة المحددة',
    yourCard: 'صورتك',
    categories: {
      experience: 'خبرة',
      research: 'بحث',
      comfort: 'مواساة'
    },
    spreads: {
      single: 'بطاقة واحدة',
      triple: 'سحب 3 بطاقات',
      eitherOr: 'إما/أو',
      penta: 'سحب 5 بطاقات',
      celtic: 'الصليب الكلتي'
    },
    positions: {
      single: ["نصيحة اليوم"],
      triple: ['الماضي', 'الحاضر', 'المستقبل'],
      penta: ['الماضي', 'الحاضر', 'المستقبل', 'النصيحة', 'النتيجة'],
      eitherOr: ['الوضع الحالي', 'عملية أ', 'نتيجة أ', 'عملية ب', 'نتيجة ب'],
      celtic: ['الحاضر', 'التحدي', 'اللاوعي', 'الماضي', 'الأهداف', 'المستقبل القريب', 'الموقف', 'البيئة', 'الآمال/المخاوف', 'النتيجة']
    }
  },
  zh: {
    title: '周三 AI 塔罗',
    subtitle: '透过深渊之镜寻找你的道路',
    dailyFortune: '今日运势',
    dailyFortuneDesc: '用三张神秘的牌分析你一天的流向。',
    getProphecy: '获取启示',
    shuffling: '正在洗牌',
    shufflingDesc: '宇宙正在回答你的问题',
    encyclopedia: '塔罗百科',
    treeOfLife: '生命之树',
    temple: '共鸣神殿',
    promo: {
      collectSeal: "领取今日的神圣印章",
      checkLibrary: "图书馆已有新的智慧结晶",
      soulsGathered: "位灵魂在此相聚",
      yourRank: "您的灵性等级",
      seals: "印章"
    },
    back: '返回主页',
    interpretationRequest: '请求神圣解读',
    repick: '重新抽牌',
    home: '主页',
    loading: '正在解개命运之线...',
    attendance: '每日签도',
    guestbook: '灵魂对话',
    library: '智慧图书馆',
    scannedCard: '识别出的牌',
    yourCard: '你的照片',
    categories: {
      experience: '经验',
      research: '研究',
      comfort: '慰藉'
    },
    spreads: {
      single: '单牌抽取',
      triple: '三牌排阵',
      eitherOr: '二选一',
      penta: '五牌排阵',
      celtic: '凯尔特十字'
    },
    positions: {
      single: ["今日建议"],
      triple: ['过去', '现在', '未来'],
      penta: ['过去', '现在', '未来', '建议', '结果'],
      eitherOr: ['现状', '选项A过程', '选项A结果', '选项B过程', '选项B结果'],
      celtic: ['现在', '障碍', '潜意识', '过去', '目标', '近未来', '态度', '환경', '希望与恐惧', '结果']
    }
  },
  ja: {
    title: '水曜 AI タロット',
    subtitle: '深淵의 鏡を通してあなたの道を見つける',
    dailyFortune: '今日の運勢',
    dailyFortuneDesc: '三つの神秘的なカードで今日の一日の流れを分析します. ',
    getProphecy: '預言を受け取る',
    shuffling: 'シャッフル中',
    shufflingDesc: '宇宙があなたの問い에 答えています',
    encyclopedia: 'タロット百科事典',
    treeOfLife: '生命의 樹',
    temple: '交感の神殿',
    promo: {
      collectSeal: "今日の神聖な印章を受け取る",
      checkLibrary: "智慧の図書館に新しい記録が届きました",
      soulsGathered: "人の魂がここに集まっています",
      yourRank: "あなたの霊적ランク",
      seals: "個の印章"
    },
    back: 'メインに戻る',
    interpretationRequest: '神聖な解釈を依頼する',
    repick: 'もう一度引く',
    home: 'ホーム',
    loading: '運命の糸を解いています...',
    attendance: '出席確認',
    guestbook: '魂の対話',
    library: '智慧の図書館',
    scannedCard: '識別されたカード',
    yourCard: 'あなたの写真',
    categories: {
      experience: '経験',
      research: '研究',
      comfort: '慰め'
    },
    spreads: {
      single: '1枚引き',
      triple: '3枚スプレッド',
      eitherOr: '二者択一',
      penta: '5枚スプレッド',
      celtic: 'ケルト十字'
    },
    positions: {
      single: ["今日のアドバイス"],
      triple: ['過去', '現在', '未来'],
      penta: ['過去', '현재', '未来', '助言', '結果'],
      eitherOr: ['現状', '選択肢Aの流れ', '選択肢Aの結果', '選択肢Bの流れ', '選択肢Bの結果'],
      celtic: ['現状', '障害', '潜在意識', '過去', '目標', '近い未来', '態度', '環境', '希望と恐れ', '最終結果']
    }
  },
};

const IMG_BASE = 'https://gideon-maina.github.io/Tarot-Cards-API/images/cards';
const pad = (n: number) => n.toString().padStart(2, '0');

const MAJOR_ARCANA: TarotCard[] = [
  { id: 'm00', name: '0. 바보 (The Fool)', keyword: '시작, 순수, 모험, 잠재력', description: '새로운 여정의 출발점에 서 있습니다. 무한한 가능성을 믿고 미지의 세계로 용기 있게 첫발을 내디뎌보세요.', imageUrl: `${IMG_BASE}/00.jpg` },
  { id: 'm01', name: 'I. 마법사 (The Magician)', keyword: '창조, 능력, 의지, 실현', description: '당신에겐 모든 도구가 준비되어 있습니다. 지혜와 기술을 발휘하여 생각을 현실로 만드세요.', imageUrl: `${IMG_BASE}/01.jpg` },
  { id: 'm02', name: 'II. 고위 여사제 (The High Priestess)', keyword: '직관, 지혜, 신비, 내면의 소리', description: '침착하게 내면의 목소리에 귀를 기울이세요. 직관적인 통찰력이 필요한 시기입니다.', imageUrl: `${IMG_BASE}/02.jpg` },
  { id: 'm03', name: 'III. 여황제 (The Empress)', keyword: '풍요, 모성, 자연, 결실', description: '아름다움과 풍요로움이 당신의 삶에 가득합니다. 새로운 것을 잉태하고 결실을 맺으세요.', imageUrl: `${IMG_BASE}/03.jpg` },
  { id: 'm04', name: 'IV. 황제 (The Emperor)', keyword: '권위, 구조, 통제, 질서', description: '안정적인 기반 위에 질서를 세워야 할 때입니다. 리더십과 책임감을 가지고 상황을 통제하세요.', imageUrl: `${IMG_BASE}/04.jpg` },
  { id: 'm05', name: 'V. 교황 (The Hierophant)', keyword: '전통, 가르침, 규범, 조언', description: '전통적인 가치와 지혜를 존중하세요. 공동체의 규칙을 따르며 안정을 찾는 것이 좋습니다.', imageUrl: `${IMG_BASE}/05.jpg` },
  { id: 'm06', name: 'VI. 연인 (The Lovers)', keyword: '사랑, 선택, 조화, 결합', description: '중요한 선택의 기로에 서 있습니다. 조화와 균형을 이루는 방향으로 나아가세요.', imageUrl: `${IMG_BASE}/06.jpg` },
  { id: 'm07', name: 'VII. 전차 (The Chariot)', keyword: '승리, 통제, 결단력, 전진', description: '강한 의지로 양극단의 에너지를 조절하며 승리를 향해 돌진하세요.', imageUrl: `${IMG_BASE}/07.jpg` },
  { id: 'm08', name: 'VIII. 힘 (Strength)', keyword: '용기, 인내, 부드러운 카리스마', description: '내면의 힘이 진정한 강함입니다. 인내와 자애로움으로 상황을 유연하게 대처하세요.', imageUrl: `${IMG_BASE}/08.jpg` },
  { id: 'm09', name: 'IX. 은둔자 (The Hermit)', keyword: '성찰, 고독, 안내, 지혜', description: '잠시 멈춰 서서 혼자만의 시간을 가질 필요가 있습니다. 내면의 지혜를 찾는 성찰의 시기입니다.', imageUrl: `${IMG_BASE}/09.jpg` },
  { id: 'm10', name: 'X. 운명의 수레바퀴 (Wheel of Fortune)', keyword: '변화, 행운, 숙명, 순환', description: '운명의 흐름이 바뀌고 있습니다. 다가오는 변화를 기꺼이 받아들이세요.', imageUrl: `${IMG_BASE}/10.jpg` },
  { id: 'm11', name: 'XI. 정의 (Justice)', keyword: '공정, 균형, 인과응보, 판단', description: '진실을 직시하고 공정하게 판단하세요. 행동에 따르는 책임과 결과가 따를 것입니다.', imageUrl: `${IMG_BASE}/11.jpg` },
  { id: 'm12', name: 'XII. 매달린 사람 (The Hanged Man)', keyword: '희생, 새로운 시각, 정지, 인내', description: '세상을 거꾸로 바라보세요. 정지된 상태에서 인내하며 상황을 다르게 해석해야 합니다.', imageUrl: `${IMG_BASE}/12.jpg` },
  { id: 'm13', name: 'XIII. 죽음 (Death)', keyword: '종결, 전환, 새로운 시작, 변형', description: '낡은 것은 끝나고 새로운 것이 시작됩니다. 과거를 놓아주어야 미래를 맞이할 수 있습니다.', imageUrl: `${IMG_BASE}/13.jpg` },
  { id: 'm14', name: 'XIV. 절제 (Temperance)', keyword: '조화, 인내, 중용, 치유', description: '극단을 피하고 서로 다른 요소를 조화롭게 섞으세요. 균형을 유지하는 것이 핵심입니다.', imageUrl: `${IMG_BASE}/14.jpg` },
  { id: 'm15', name: 'XV. 악마 (The Devil)', keyword: '속박, 중독, 물질주의, 유혹', description: '집착이나 유혹에서 벗어나 진정한 자유를 찾기 위한 각성이 필요합니다.', imageUrl: `${IMG_BASE}/15.jpg` },
  { id: 'm16', name: 'XVI. 탑 (The Tower)', keyword: '급격한 변화, 붕괴, 깨달음, 해방', description: '거짓된 기반이 무너지고 있습니다. 고통스럽지만 진실을 마주하게 될 것입니다.', imageUrl: `${IMG_BASE}/16.jpg` },
  { id: 'm17', name: 'XVII. 별 (The Star)', keyword: '희망, 영감, 평온, 정화', description: '어두운 밤을 비추는 별처럼 희망을 가지세요. 미래를 향한 영감이 찾아옵니다.', imageUrl: `${IMG_BASE}/17.jpg` },
  { id: 'm18', name: 'XVIII. 달 (The Moon)', keyword: '불안, 무의식, 환상, 모호함', description: '불안과 두려움을 직면하고 무의식의 소리에 귀 기울이며 길을 찾아야 합니다.', imageUrl: `${IMG_BASE}/18.jpg` },
  { id: 'm19', name: 'XXI. 태양 (The Sun)', keyword: '성공, 활력, 기쁨, 명료함', description: '밝은 미래와 기쁨이 당신을 기다립니다. 성공의 기운이 가득하니 삶을 즐기세요.', imageUrl: `${IMG_BASE}/19.jpg` },
  { id: 'm20', name: 'XX. 심판 (Judgement)', keyword: '부활, 결단, 소명, 보상', description: '과거의 노력이 결실을 맺거나 새로운 기회가 찾아옵니다. 자신을 돌아보고 새 출발할 때입니다.', imageUrl: `${IMG_BASE}/20.jpg` },
  { id: 'm21', name: 'XXI. 세계 (The World)', keyword: '완성, 성취, 통합, 새로운 차원', description: '하나의 여정이 마무리되었습니다. 통합과 완성을 축하하며 다음 여행을 준비하세요.', imageUrl: `${IMG_BASE}/21.jpg` }
];

const generateSuit = (suitCode: string, suitKo: string, element: string, startIndex: number, keywords: string[], descriptions: string[]): TarotCard[] => {
  const cards: TarotCard[] = [];
  const numbers = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Page', 'Knight', 'Queen', 'King'];
  
  for (let i = 0; i < 14; i++) {
    const fileNum = pad(startIndex + i);
    cards.push({
      id: `${suitCode}${pad(i + 1)}`,
      name: `${suitKo} ${i < 10 ? (i === 0 ? '에이스' : i + 1) : ['페이지', '나이트', '퀸', '킹'][i - 10]} (${numbers[i]} of ${suitCode === 'w' ? 'Wands' : suitCode === 'c' ? 'Cups' : suitCode === 's' ? 'Swords' : 'Pentacles'})`,
      keyword: keywords[i],
      description: `${element}: ${descriptions[i]}`,
      imageUrl: `${IMG_BASE}/${fileNum}.jpg`
    });
  }
  return cards;
};

const WANDS_DATA = {
  keywords: ['열정적 시작', '확장을 위한 결단', '비전의 확립', '축하와 안정', '경쟁을 통한 성장', '승리와 인정', '용기 있는 방어', '신속한 전개', '인내와 경계', '책임의 무게', '새로운 소식', '거침없는 열정', '매력적인 리더십', '확고한 추진력'],
  descriptions: ['새로운 에너지와 열정이 싹틉니다.', '중요한 목표를 향해 나아갈 결심을 합니다.', '성장을 위한 기반이 닦이고 확장이 일어납니다.', '축하할 일이나 평온한 휴식이 찾아옵니다.', '의견 차이로 인한 경쟁이나 갈등이 예상됩니다.', '노력의 결실로 승리와 인정을 받게 됩니다.', '자신의 입장을 지키기 위한 용기와 투쟁이 필요합니다.', '상황이 매우 빠르게 진행될 것입니다.', '과거의 상처로 인한 경계심과 인내가 필요합니다.', '과도한 책임감으로 인한 압박감을 견뎌야 합니다.', '열정적인 소식이나 새로운 아이디어가 도착합니다.', '목표를 향해 망설이지 말고 돌진하세요.', '따뜻하고 카리스마 있는 리더십을 발휘합니다.', '확고한 의지로 목표를 실현시키는 지도자입니다.']
};

const CUPS_DATA = {
  keywords: ['감정의 축복', '조화로운 결합', '즐거운 화합', '권태와 정체', '상실과 희망', '그리움과 추억', '환상과 선택', '새로운 가치', '정서적 만족', '완전한 행복', '순수한 감성', '로맨틱한 제안', '직관적 공감', '성숙한 포용력'],
  descriptions: ['새로운 사랑이나 정서적 풍요가 시작됩니다.', '조화로운 관계와 파트너십이 형성됩니다.', '기쁨을 나누며 성과를 축하하는 시간입니다.', '주변의 기회를 알아채지 못하는 무기력한 상태입니다.', '상실감에 젖어 있지만 아직 남은 희망을 보세요.', '과거의 순수했던 기억이 위안을 줍니다.', '너무 많은 선택지 앞에서 혼란스러울 수 있습니다.', '더 나은 가치를 위해 정든 곳을 떠나기로 결심합니다.', '개인적인 소망이 성취되어 만족감을 느깁니다.', '가족의 화목과 완전한 정서적 안정을 누립니다.', '호기심 많고 감수성 풍부한 소식을 듣게 됩니다.', '따뜻하고 낭만적인 제안이 찾아옵니다.', '내면의 통찰과 공감 능력이 뛰어난 치유자입니다.', '감정을 다스릴 줄 아는 현명한 지도자입니다.']
};

const SWORDS_DATA = {
  keywords: ['지적 돌파구', '교착과 균형', '마음의 상처', '충전을 위한 휴식', '패배와 굴욕', '어려움에서의 탈출', '전략적인 신중함', '제한된 사고', '심리적 압박', '완전한 종결', '예리한 통찰', '과감한 돌격', '냉철한 판단', '확고한 신념'],
  descriptions: ['명쾌한 해답이 나옵니다.', '평정을 찾으세요.', '판단에 주의하세요.', '정신적 휴식이 필요합니다.', '도덕성을 지키세요.', '평온으로 이동합니다.', '신중하게 계획하세요.', '부정적 생각에서 깨어나세요.', '두려움은 환상입니다.', '고통이 끝났습니다.', '상황을 주시하세요.', '냉정하게 행동하세요.', '공정하게 판단하세요.', '논리로 정리하세요.']
};

const PENTACLES_DATA = {
  keywords: ['현실적 기회', '유연한 균형', '협력의 기술', '소유와 집착', '재정적 고난', '상호 지원', '인내의 기다림', '성실한 노력', '물질적 독립', '가문의 번영', '실질적 제안', '성실한 추진', '풍요로운 관리', '실용적 성공'],
  descriptions: ['기회가 찾아옵니다.', '균형을 잡으세요.', '기술을 발휘하세요.', '안정을 유지하세요.', '도움을 구하세요.', '정당한 대가를 나눕니다.', '결실을 기다리세요.', '노력은 배신하지 않습니다.', '풍요를 즐기세요.', '유산을 지키세요.', '배움을 실천하세요.', '목표를 완수하세요.', '주변을 돌보세요.', '성공을 유지하세요.']
};

export const TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...generateSuit('w', '완드', '불', 22, WANDS_DATA.keywords, WANDS_DATA.descriptions), 
  ...generateSuit('c', '컵', '물', 36, CUPS_DATA.keywords, CUPS_DATA.descriptions),
  ...generateSuit('s', '검', '공기', 50, SWORDS_DATA.keywords, SWORDS_DATA.descriptions),
  ...generateSuit('p', '펜타클', '흙', 64, PENTACLES_DATA.keywords, PENTACLES_DATA.descriptions)
];

export interface ExtendedSephiroth extends Sephiroth {
  symbol: string;
}

export const SEPHIROTH_DATA: ExtendedSephiroth[] = [
  { number: 1, name: '케테르', hebrew: 'Kether', meaning: '왕관', planet: '제1가동자', color: '#FFFFFF', symbol: '🌀', description: '신의 의지, 순수한 존재, 창조의 근원점입니다.', tarotLink: '모든 에이스(Aces) 카드' },
  { number: 2, name: '호크마', hebrew: 'Chokmah', meaning: '지혜', planet: '황도대', color: '#B0C4DE', symbol: '✨', description: '남성적 원리, 확장하는 에너지, 지혜의 빛입니다.', tarotLink: '모든 2번 카드' },
  { number: 3, name: '비나', hebrew: 'Binah', meaning: '이해', planet: '토성', color: '#000000', symbol: '♄', description: '여성적 원리, 형상화하는 힘, 우주의 어머니입니다.', tarotLink: '모든 3번 카드' },
  { number: 4, name: '헤세드', hebrew: 'Chesed', meaning: '자비', planet: '목성', color: '#4169E1', symbol: '♃', description: '사랑, 풍요, 관용, 건설적인 에너지입니다.', tarotLink: '모든 4번 카드' },
  { number: 5, name: '게부라', hebrew: 'Gevurah', meaning: '심판', planet: '화성', color: '#FF0000', symbol: '♂', description: '힘, 파괴, 엄격함, 정화와 규율입니다.', tarotLink: '모든 5번 카드' },
  { number: 6, name: '티페레트', hebrew: 'Tiphereth', meaning: '아름다움', planet: '태양', color: '#FFD700', symbol: '☉', description: '균형, 조화, 중심, 자아의 실현입니다.', tarotLink: '모든 6번 카드' },
  { number: 7, name: '네차흐', hebrew: 'Netzach', meaning: '승리', planet: '금성', color: '#228B22', symbol: '♀', description: '감정, 본능, 예술, 영속하는 승리입니다.', tarotLink: '모든 7번 카드' },
  { number: 8, name: '호드', hebrew: 'Hod', meaning: '영광', planet: '수성', color: '#FFA500', symbol: '☿', description: '지성, 소통, 마법, 분석적인 사고입니다.', tarotLink: '모든 8번 카드' },
  { number: 9, name: '예소드', hebrew: 'Yesod', meaning: '기초', planet: '달', color: '#800080', symbol: '☾', description: '무의식, 상상력, 아스트랄체, 기억의 창고입니다.', tarotLink: '모든 9번 카드' },
  { number: 10, name: '말쿠트', hebrew: 'Malkuth', meaning: '왕국', planet: '지구', color: '#556B2F', symbol: '⊕', description: '물질 세계, 완성된 형상, 육체적 현실입니다.', tarotLink: '모든 10번 및 페이지(Page) 카드' }
];

export const COLORS = {
  primary: '#e94560',
  secondary: '#0f3460',
  background: '#1a1a2e',
  accent: '#16213e'
};
