export const LANGS = [
  { code: 'ka', label: 'KA' },
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
];

export const STORAGE_KEY = 'nexivo-lang';
export const THEME_KEY = 'nexivo-theme';

export function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && ['ka', 'en', 'ru'].includes(saved)) return saved;
  } catch {
    /* ignore */
  }
  // First visit: Georgian by default
  return 'ka';
}

export function detectTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* ignore */
  }
  // First visit: dark by default (diplomat graphite)
  return 'dark';
}

const niches = {
  ecommerce: {
    id: 'ecommerce',
    icon: 'box',
    image: '/brand/icon-ecommerce.jpg',
    ka: {
      title: 'ელ-კომერცია და მიწოდება',
      pain: 'ტიპური შეკითხვები სტატუსზე, მიწოდებასა და დაბრუნებაზე იტვირთება მხარდაჭერას.',
      solutions: [
        'ტექსტური / ხმოვანი AI ასისტენტი 24/7',
        'ავტომატური პასუხები შეკვეთის სტატუსზე',
        'თბილი ლიდის გადაცემა ოპერატორთან',
      ],
    },
    en: {
      title: 'E-commerce & delivery',
      pain: 'Order status, shipping, and returns flood support with the same questions.',
      solutions: [
        'Text / voice AI assistant 24/7',
        'Automatic order-status answers',
        'Warm handoff to a human agent',
      ],
    },
    ru: {
      title: 'E-commerce и доставка',
      pain: 'Статус заказа, доставка и возвраты забивают поддержку однотипными вопросами.',
      solutions: [
        'Текстовый / голосовой AI-ассистент 24/7',
        'Автоответы по статусу заказа',
        'Передача тёплого диалога оператору',
      ],
    },
  },
  tourism: {
    id: 'tourism',
    icon: 'globe',
    image: '/brand/icon-tourism.jpg',
    ka: {
      title: 'ტურიზმი და hospitality',
      pain: 'სტუმრები წერენ რამდენიმე ენაზე — ჯავშანი, FAQ, ტრანსფერი.',
      solutions: [
        'მულტიენოვანი ბოტი ჯავშნისა და FAQ-სთვის',
        'Messenger / ვებსაიტის ინტეგრაცია',
        'პერსონალური რეკომენდაციები',
      ],
    },
    en: {
      title: 'Tourism & hospitality',
      pain: 'Guests ask in several languages about booking, FAQ, and transfers.',
      solutions: [
        'Multilingual booking & FAQ bot',
        'Messenger / website integration',
        'Personalized recommendations',
      ],
    },
    ru: {
      title: 'Туризм и hospitality',
      pain: 'Гости пишут на разных языках: бронь, FAQ, трансфер.',
      solutions: [
        'Мультиязычный бот брони и FAQ',
        'Интеграция Messenger / сайта',
        'Персональные рекомендации',
      ],
    },
  },
  realty: {
    id: 'realty',
    icon: 'building',
    image: '/brand/icon-realty.jpg',
    ka: {
      title: 'უძრავი ქონება',
      pain: 'გრძელი გაყიდვის ციკლი — კლიენტს უჭირს ვიზუალიზაცია და არჩევანი.',
      solutions: [
        'ლიდების მიღება და კვალიფიკაცია',
        'პრეზენტაციების / ვიზუალების გენერაცია',
        'ავტომატური ფოლოუ-აპი',
      ],
    },
    en: {
      title: 'Real estate',
      pain: 'Long sales cycles — buyers struggle to visualize and decide.',
      solutions: [
        'Lead intake and qualification',
        'Presentation / visual generation',
        'Automated follow-up',
      ],
    },
    ru: {
      title: 'Недвижимость',
      pain: 'Длинный цикл сделки — клиенту сложно визуализировать и выбрать.',
      solutions: [
        'Приём и квалификация лидов',
        'Генерация презентаций / визуалов',
        'Автоматические follow-up',
      ],
    },
  },
  edtech: {
    id: 'edtech',
    icon: 'book',
    image: '/brand/icon-edtech.jpg',
    ka: {
      title: 'Telegram და ონლაინ სწავლება',
      pain: 'იგივე კითხვები მეორდება; კურატორები გადატვირთულები არიან.',
      solutions: [
        'კურსის AI ასისტენტი',
        'ძებნა კონტენტის ბაზაში მნიშვნელობით',
        'ავტომატური გაყიდვების ძაბრი',
      ],
    },
    en: {
      title: 'Telegram & online learning',
      pain: 'The same questions repeat; curators are overloaded.',
      solutions: [
        'Course-trained AI assistant',
        'Semantic search over content',
        'Automated sales funnel',
      ],
    },
    ru: {
      title: 'Telegram и онлайн-обучение',
      pain: 'Одни и те же вопросы; кураторы перегружены.',
      solutions: [
        'AI-ассистент по материалам курса',
        'Умный поиск по базе контента',
        'Автоматизированная воронка',
      ],
    },
  },
  clinics: {
    id: 'clinics',
    icon: 'cross',
    image: '/brand/icon-clinics.jpg',
    ka: {
      title: 'კლინიკები',
      pain: 'ჩაწერა ოპერატორის მეშვეობით ნელია; FAQ იკავებს ხაზს.',
      solutions: [
        'ხმოვანი / ჩატ ბოტი ჩაწერისთვის',
        'პასუხები ხშირ კითხვებზე',
        'შეხსენებები ვიზიტებზე',
      ],
    },
    en: {
      title: 'Clinics',
      pain: 'Booking through operators is slow; FAQ blocks the line.',
      solutions: [
        'Voice / chat booking bot',
        'Answers to frequent questions',
        'Visit reminders',
      ],
    },
    ru: {
      title: 'Клиники',
      pain: 'Запись через операторов медленная; FAQ занимает линию.',
      solutions: [
        'Голосовой / чат-бот записи',
        'Ответы на частые вопросы',
        'Напоминания о визитах',
      ],
    },
  },
  competencies: {
    id: 'competencies',
    icon: 'nodes',
    image: '/brand/icon-competencies.jpg',
    ka: {
      title: 'ჩვენი კომპეტენციები',
      pain: 'საჭიროა არა ერთი ბოტი, არამედ სისტემა: გაყიდვები, მხარდაჭერა, ცოდნა და ანალიტიკა.',
      solutions: [
        'AI ბოტები და ავტომატური ძაბრები',
        'ძებნა დოკუმენტებსა და კონტენტში',
        'ხმოვანი ასისტენტები, ანალიტიკა, პრეზენტაციები',
      ],
    },
    en: {
      title: 'Our competencies',
      pain: 'You need more than one bot — a system for sales, support, knowledge, and analytics.',
      solutions: [
        'AI bots and automated funnels',
        'Search across docs and content',
        'Voice assistants, analytics, presentations',
      ],
    },
    ru: {
      title: 'Наши компетенции',
      pain: 'Нужна не одна кнопка-бот, а система: продажи, поддержка, знания и аналитика.',
      solutions: [
        'AI-боты и автоворонки',
        'Поиск по документам и контенту',
        'Голос, аналитика, презентации',
      ],
    },
  },
};

export const dict = {
  ka: {
    nav: {
      who: 'ვინ ვართ',
      going: 'სად მივდივართ',
      better: 'რას ვაუმჯობესებთ',
      directions: 'მიმართულებები',
      contact: 'კონტაქტი',
    },
    cta: {
      messenger: 'Messenger',
      discuss: 'განვიხილოთ ამოცანა',
      explore: 'მიმართულებები',
      close: 'დახურვა',
      send: 'გაგზავნა',
      soon: 'Messenger მალე დაემატება — დატოვეთ მოთხოვნა ქვემოთ.',
      themeLight: 'ღია თემა',
      themeDark: 'მუქი თემა',
    },
    hero: {
      descriptor: 'AI-განვითარება · საქართველო',
      headline: 'მარტივი. ზუსტი. სამუშაო.',
      support:
        'ვქმნით AI გადაწყვეტილებებს ბიზნესისთვის საქართველოში — მხარდაჭერა, გაყიდვები, ცოდნის ბაზა.',
    },
    hub: {
      hint: 'აირჩიეთ მიმართულება',
      pain: 'ტკივილი',
      solutions: 'რას ვაკეთებთ',
      openAbout: 'გახსენით NEXIVO',
    },
    about: {
      title: 'NEXIVO',
      whoTitle: 'ვინ ვართ',
      whoText:
        'AI სტუდია თბილისში. ვაერთიანებთ სიმარტივესა და ინჟინერიას: ბოტები, ძებნა, ანალიტიკა და ავტომატიზაცია — თქვენი პროცესის ქვეშ.',
      ideasTitle: 'ჩვენი იდეები',
      ideasText:
        'ტექნოლოგია უნდა იყოს მშვიდი და გასაგები. ვაშენებთ პროდუქტებს, რომლებიც მუშაობს ყოველდღე — ყოველგვარი ზედმეტი ხმაურის გარეშე.',
      communityTitle: 'ვეძებთ კომუნიტის',
      communityText:
        'პარტნიორები, სტუდიები და გუნდები საქართველოში და მის ფარგლებს გარეთ — ვინც AI-ს ნერგავს ბიზნესში. დაგვიკავშირდით Messenger-ით.',
    },
    who: {
      title: 'ვინ ვართ',
      text: 'NEXIVO არის AI სტუდია თბილისში. ვაერთიანებთ სიმარტივესა და ინჟინერიას: ბოტები, ძებნა, ანალიტიკა და ავტომატიზაცია — თქვენი პროცესის ქვეშ.',
    },
    going: {
      title: 'სად მივდივართ',
      steps: [
        {
          label: 'ახლა',
          text: 'სწრაფი AI პროდუქტები ნიშებისთვის: მხარდაჭერა, ლიდები, ცოდნა.',
        },
        {
          label: 'შემდეგ',
          text: 'ღრმა ინტეგრაციები CRM, მონაცემებსა და ოპერაციებთან.',
        },
        {
          label: 'შემდგომ',
          text: 'გრძელვადიანი AI პარტნიორობა — მოდელები თქვენს მონაცემებზე.',
        },
      ],
    },
    better: {
      title: 'რას ვაუმჯობესებთ',
      text: 'ყოველი ჩაშვების შემდეგ ვზომავთ შედეგს და ვასწავლით სისტემას თავიდან. უკეთესი პასუხები, ნაკლები ხელით სამუშაო, უფრო მაღალი კონვერსია.',
      points: [
        'იტერაციები რეალურ მეტრიკებზე',
        'უსაფრთხოება და კონტროლი მონაცემებზე',
        'გადაცემა ადამიანზე რთულ შემთხვევებში',
      ],
    },
    contact: {
      title: 'კონტაქტი',
      text: 'დაგვიწერეთ Messenger-ში ან დატოვეთ მოთხოვნა — გიპასუხებთ სამუშაო საათებში.',
      name: 'სახელი',
      task: 'რა ამოცანაა?',
      channel: 'როგორ გიპასუხოთ?',
      channels: {
        messenger: 'Messenger',
        whatsapp: 'WhatsApp',
        email: 'Email',
      },
      email: 'ელფოსტა ან ტელეფონი',
      thanks: 'მოთხოვნა მიღებულია · გიპასუხებთ მალე',
    },
    footer: {
      rights: '© NEXIVO LLC',
      id: 'საიდენტიფიკაციო ნომერი 404835443',
      address:
        'საქართველო, თბილისი, კრწანისის რაიონი, ნინო და ილია ნაკაშიძეების ქ. N1, ბინა 3',
    },
    niches,
  },
  en: {
    nav: {
      who: 'Who we are',
      going: 'Where we’re going',
      better: 'What we strengthen',
      directions: 'Directions',
      contact: 'Contact',
    },
    cta: {
      messenger: 'Messenger',
      discuss: 'Discuss a project',
      explore: 'Directions',
      close: 'Close',
      send: 'Send',
      soon: 'Messenger link coming soon — leave a request below.',
      themeLight: 'Light theme',
      themeDark: 'Dark theme',
    },
    hero: {
      descriptor: 'AI Development · Georgia',
      headline: 'Simple. Precise. Built to work.',
      support:
        'We build AI for business in Georgia — support, sales, and knowledge systems that stay clear and useful.',
    },
    hub: {
      hint: 'Choose a direction',
      pain: 'Pain',
      solutions: 'What we build',
      openAbout: 'Open NEXIVO',
    },
    about: {
      title: 'NEXIVO',
      whoTitle: 'Who we are',
      whoText:
        'An AI studio in Tbilisi. We combine simplicity and engineering: bots, search, analytics, and automation — fitted to your process.',
      ideasTitle: 'Our ideas',
      ideasText:
        'Technology should feel calm and clear. We build products that work every day — without extra noise.',
      communityTitle: 'Looking for community',
      communityText:
        'Partners, studios, and teams in Georgia and beyond who bring AI into real business. Reach us on Messenger.',
    },
    who: {
      title: 'Who we are',
      text: 'NEXIVO is an AI studio in Tbilisi. We combine simplicity and engineering: bots, search, analytics, and automation — fitted to your process.',
    },
    going: {
      title: 'Where we’re going',
      steps: [
        {
          label: 'Now',
          text: 'Fast AI products for priority niches: support, leads, knowledge.',
        },
        {
          label: 'Next',
          text: 'Deeper integrations with CRM, data, and operations.',
        },
        {
          label: 'Beyond',
          text: 'Long-term AI partnership — models on your data.',
        },
      ],
    },
    better: {
      title: 'What we strengthen',
      text: 'After every launch we measure outcomes and retrain the system. Better answers, less manual work, higher conversion.',
      points: [
        'Iteration on real metrics',
        'Data control and safety',
        'Human handoff for hard cases',
      ],
    },
    contact: {
      title: 'Contact',
      text: 'Message us on Messenger or leave a request — we reply within business hours.',
      name: 'Name',
      task: 'What’s the task?',
      channel: 'How should we reply?',
      channels: {
        messenger: 'Messenger',
        whatsapp: 'WhatsApp',
        email: 'Email',
      },
      email: 'Email or phone',
      thanks: 'Request received · we’ll reply soon',
    },
    footer: {
      rights: '© NEXIVO LLC',
      id: 'Identification number 404835443',
      address:
        'Georgia, Tbilisi, Krtsanisi District, Nino and Ilia Nakashidze St. No. 1, Apt. 3',
    },
    niches,
  },
  ru: {
    nav: {
      who: 'Кто мы',
      going: 'К чему идём',
      better: 'Чем усиливаем',
      directions: 'Направления',
      contact: 'Контакт',
    },
    cta: {
      messenger: 'Messenger',
      discuss: 'Обсудить задачу',
      explore: 'Направления',
      close: 'Закрыть',
      send: 'Отправить',
      soon: 'Ссылка Messenger скоро — оставьте заявку ниже.',
      themeLight: 'Светлая тема',
      themeDark: 'Тёмная тема',
    },
    hero: {
      descriptor: 'AI-разработка · Грузия',
      headline: 'Просто. Точно. В деле.',
      support:
        'Делаем AI для бизнеса в Грузии — поддержка, продажи и базы знаний без лишнего шума.',
    },
    hub: {
      hint: 'Выберите направление',
      pain: 'Боль',
      solutions: 'Что делаем',
      openAbout: 'Открыть NEXIVO',
    },
    about: {
      title: 'NEXIVO',
      whoTitle: 'Кто мы',
      whoText:
        'AI-студия в Тбилиси. Соединяем простоту и инженерию: боты, поиск, аналитика и автоматизация — под ваш процесс.',
      ideasTitle: 'Наши идеи',
      ideasText:
        'Технология должна быть спокойной и понятной. Делаем продукты, которые работают каждый день — без лишнего шума.',
      communityTitle: 'Ищем комьюнити',
      communityText:
        'Партнёры, студии и команды в Грузии и за её пределами, кто внедряет AI в бизнес. Пишите в Messenger.',
    },
    who: {
      title: 'Кто мы',
      text: 'NEXIVO — AI-студия в Тбилиси. Соединяем простоту и инженерию: боты, поиск, аналитика и автоматизация — под ваш процесс.',
    },
    going: {
      title: 'К чему идём',
      steps: [
        {
          label: 'Сейчас',
          text: 'Быстрые AI-продукты для приоритетных ниш: поддержка, лиды, знания.',
        },
        {
          label: 'Рядом',
          text: 'Глубокие интеграции с CRM, данными и операционкой.',
        },
        {
          label: 'Дальше',
          text: 'Долгое партнёрство — модели на ваших данных.',
        },
      ],
    },
    better: {
      title: 'Чем усиливаем',
      text: 'После каждого запуска измеряем результат и дообучаем систему. Лучшие ответы, меньше ручной работы, выше конверсия.',
      points: [
        'Итерации по реальным метрикам',
        'Контроль и безопасность данных',
        'Передача человеку в сложных случаях',
      ],
    },
    contact: {
      title: 'Контакт',
      text: 'Напишите в Messenger или оставьте заявку — ответим в рабочие часы.',
      name: 'Имя',
      task: 'Какая задача?',
      channel: 'Как ответить?',
      channels: {
        messenger: 'Messenger',
        whatsapp: 'WhatsApp',
        email: 'Email',
      },
      email: 'Email или телефон',
      thanks: 'Заявка принята · ответим скоро',
    },
    footer: {
      rights: '© NEXIVO LLC',
      id: 'Идентификационный номер 404835443',
      address:
        'Грузия, Тбилиси, р-н Крцаниси, ул. Нино и Ильи Накашидзе, №1, кв. 3',
    },
    niches,
  },
};

export const nicheOrder = [
  'ecommerce',
  'tourism',
  'realty',
  'edtech',
  'clinics',
  'competencies',
];

export function t(lang, path) {
  const parts = path.split('.');
  let cur = dict[lang] || dict.ka;
  for (const p of parts) {
    cur = cur?.[p];
  }
  return cur ?? path;
}

export function nicheCopy(lang, id) {
  const n = niches[id];
  return n?.[lang] || n?.en;
}
