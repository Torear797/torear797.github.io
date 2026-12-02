import type { Lang } from '../i18n/ui';

export interface PrivacySection {
  number: number;
  id: string;           // для якоря: #analytics
  title: string;        // заголовок секции
  paragraphs?: string[]; // обычные параграфы (можно с HTML-разметкой)
  list?: string[];       // маркированный список
  callout?: string;      // выделенный блок (HTML)
}

export interface PrivacyDoc {
  appSlug: string;
  lastUpdated: string;  // ISO-дата
  title: string;
  subtitle: string;
  intro: string[];      // вводные параграфы до секций
  sections: PrivacySection[];
  contactEmail: string;
}

export const privacyDocs: Record<string, Record<Lang, PrivacyDoc>> = {
  'medici-solitaire': {
    en: {
      appSlug: 'medici-solitaire',
      lastUpdated: '2026-12-01',
      title: 'Privacy Policy for Medici Solitaire',
      subtitle: 'A local-first intention app. No account. No backend.',
      intro: [
        '<strong>Medici Solitaire</strong> ("the App") is an application for working with intention chains, developed by <strong>Artem Klych</strong> ("Developer", "we", "us"). The App does not require an account, has no backend server, and stores your data exclusively on your device.',
        'This Privacy Policy explains what information is processed when you use the App, where it is stored, and how you can control it.',
      ],
      sections: [
        {
          number: 1,
          id: 'summary',
          title: 'Summary',
          list: [
            '<strong>We do not collect the content you create.</strong> We have no access to your chains, notes, or any other information you enter into the App.',
            '<strong>We use a limited analytics SDK (AppMetrica) to understand technical usage.</strong> AppMetrica processes non-personalised technical data that cannot be used to identify you.',
            '<strong>We do not sell or share your data with third parties for advertising.</strong> The only third-party service integrated is AppMetrica, which acts as a data processor on our behalf.',
            '<strong>The App has no backend.</strong> It does not send your content to any server controlled by us.',
          ],
        },
        {
          number: 2,
          id: 'data-you-create',
          title: 'Data You Create and Where It Is Stored',
          paragraphs: ['The App processes data that you voluntarily create:'],
          list: [
            'Chain texts and card layouts;',
            'Event diary entries, dates, and notes;',
            'App settings (e.g., display preferences, theme).',
          ],
        },
        {
          number: 3,
          id: 'analytics',
          title: 'Analytics (AppMetrica)',
          paragraphs: [
            'We use <strong>AppMetrica</strong>, an analytics service provided by Yandex, to collect aggregated, non-personalised technical information about how the App is used. AppMetrica helps us understand app performance and improve the user experience.',
            '<strong>What AppMetrica may collect (by default):</strong> device information (OS version, device model, screen resolution), app usage data (launches, taps, session duration, in-app events), identifiers (a device-level identifier such as IDFA <strong>only if</strong> you have granted tracking permission via App Tracking Transparency), and diagnostic data (crash logs, performance metrics).',
            'AppMetrica does <strong>not</strong> collect the content of your chains or diary. According to Yandex, all data processed by AppMetrica is non-personalised and cannot be used to identify an individual user.',
            'You can disable the collection of analytics data at any time from the App\'s settings (e.g., a "Privacy" or "Analytics" toggle). When disabled, AppMetrica stops sending statistics from your device.',
          ],
          callout:
            'For more information about how Yandex processes data, please refer to the <a href="https://yandex.ru/legal/confidential/en/" target="_blank" rel="noopener noreferrer">Yandex Privacy Policy</a> and the <a href="https://yandex.com/legal/metrica_agreement/" target="_blank" rel="noopener noreferrer">AppMetrica Data Processing Agreement</a>.',
        },
        {
          number: 4,
          id: 'permissions',
          title: 'Permissions',
          paragraphs: [
            'The App does not request access to sensitive iOS permissions such as notifications, location, contacts, photos, or biometric authentication (Face ID / Touch ID). If future versions require any permission, it will be requested only when necessary for a specific feature, and you will be able to revoke it in iOS Settings.',
          ],
        },
        {
          number: 5,
          id: 'what-we-do-not-do',
          title: 'What We Do Not Do',
          list: [
            'We do not collect your name, email address, phone number, or any account information.',
            'We do not access the content you create in the App.',
            'We do not use cookies, tracking pixels, or fingerprinting.',
            'We do not sell, rent, or trade your data.',
            'We do not use analytics data for advertising or cross-app tracking (unless you explicitly grant tracking permission, in which case AppMetrica may use IDFA as described in Section 3).',
          ],
        },
        {
          number: 6,
          id: 'security',
          title: 'Security',
          paragraphs: [
            'Because your content is stored locally, its protection relies on iOS security mechanisms (app sandboxing, file-system encryption when a passcode is enabled). We recommend using a device passcode and keeping iOS up to date.',
          ],
        },
        {
          number: 7,
          id: 'deletion',
          title: 'Data Deletion',
          paragraphs: ['You have full control over your data:'],
          list: [
            'To delete all data and settings, simply <strong>delete the App</strong> from your device. This removes the App\'s local data.',
            'Files you have saved outside the App (e.g., in Files or shared to another app) are not deleted automatically. You can delete them manually.',
          ],
        },
        {
          number: 8,
          id: 'children',
          title: 'Children',
          paragraphs: [
            'The App is not directed to children under 13 (or the minimum age required by your jurisdiction). Because the App does not collect personal information and does not require an account, it does not knowingly collect data from children. If you believe a child has used the App, you can delete the App from the device.',
          ],
        },
        {
          number: 9,
          id: 'changes',
          title: 'Changes to This Policy',
          paragraphs: [
            'We may update this Privacy Policy from time to time to reflect changes in the App or legal requirements. The latest version will always be available at this page, and the "Last updated" date at the top will indicate when the policy was revised. If changes are material, we will endeavour to notify you through the App Store release notes.',
          ],
        },
        {
          number: 10,
          id: 'contact',
          title: 'Contact',
          paragraphs: [
            'If you have any questions about this Privacy Policy or privacy practices, please contact the Developer at:',
          ],
        },
      ],
      contactEmail: 'm.apps.support@icloud.com',
    },
    ru: {
      appSlug: 'medici-solitaire',
      lastUpdated: '2026-12-01',
      title: 'Политика конфиденциальности «Пасьянс Медичи»',
      subtitle: 'Приложение для работы с намерением. Без учётной записи. Без бэкенда.',
      intro: [
        '<strong>«Пасьянс Медичи»</strong> («Приложение») — это приложение для работы с цепочками событий, разработанное <strong>Artem Klych</strong> («Разработчик», «мы»). Приложение не требует создания учётной записи, не имеет серверной части и хранит данные исключительно на вашем устройстве.',
        'Настоящая Политика конфиденциальности объясняет, какие данные обрабатываются при использовании Приложения, где они хранятся и каким образом вы можете ими управлять.',
      ],
      sections: [
        {
          number: 1,
          id: 'summary',
          title: 'Краткое резюме',
          list: [
            '<strong>Мы не собираем создаваемый вами контент.</strong> У нас нет доступа к вашим цепочкам, заметкам и любым другим сведениям, которые вы вносите в Приложение.',
            '<strong>Мы используем ограниченный аналитический SDK (AppMetrica), чтобы понимать техническую статистику использования.</strong> AppMetrica обрабатывает обезличенные технические данные, которые не позволяют идентифицировать вас.',
            '<strong>Мы не продаём и не передаём ваши данные третьим лицам в рекламных целях.</strong> Единственный интегрированный сторонний сервис — AppMetrica, который действует как обработчик данных по нашему поручению.',
            '<strong>У Приложения нет бэкенда.</strong> Оно не отправляет ваш контент на какие-либо серверы, контролируемые нами.',
          ],
        },
        {
          number: 2,
          id: 'data-you-create',
          title: 'Какие данные вы создаёте и где они хранятся',
          paragraphs: ['Приложение работает с данными, которые вы создаёте добровольно:'],
          list: [
            'тексты цепочек и раскладки карт;',
            'записи дневника событий, даты и заметки;',
            'настройки Приложения (например, предпочтения по отображению, тема).',
          ],
        },
        {
          number: 3,
          id: 'analytics',
          title: 'Аналитика (AppMetrica)',
          paragraphs: [
            'Мы используем <strong>AppMetrica</strong> — сервис аналитики, предоставляемый компанией Яндекс, для сбора агрегированной обезличенной технической информации о том, как используется Приложение.',
            '<strong>Что AppMetrica может собирать (по умолчанию):</strong> информация об устройстве (версия ОС, модель, разрешение экрана), данные об использовании (запуски, нажатия, длительность сессий, события), идентификаторы (например, IDFA <strong>только если</strong> вы предоставили разрешение на отслеживание через App Tracking Transparency), диагностические данные (журналы сбоев, метрики).',
            'AppMetrica <strong>не</strong> собирает содержимое ваших цепочек или дневника. По данным Яндекса, вся информация, обрабатываемая AppMetrica, является обезличенной.',
            'Вы можете в любой момент отключить сбор аналитических данных в настройках Приложения (например, переключателем «Конфиденциальность» или «Аналитика»). После отключения AppMetrica перестаёт отправлять статистику с вашего устройства.',
          ],
          callout:
            'Подробнее о том, как Яндекс обрабатывает данные, см. в <a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">Политике конфиденциальности Яндекса</a> и <a href="https://yandex.ru/legal/metrica_agreement/" target="_blank" rel="noopener noreferrer">Условиях использования AppMetrica</a>.',
        },
        {
          number: 4,
          id: 'permissions',
          title: 'Разрешения iOS',
          paragraphs: [
            'Приложение не запрашивает доступ к чувствительным разрешениям iOS, таким как уведомления, геолокация, контакты, фотографии или биометрическая аутентификация (Face ID / Touch ID). Если в будущих версиях потребуется какое-либо разрешение, оно будет запрошено только при необходимости для конкретной функции.',
          ],
        },
        {
          number: 5,
          id: 'what-we-do-not-do',
          title: 'Чего мы не делаем',
          list: [
            'Не собираем ваше имя, адрес электронной почты, номер телефона или информацию об учётной записи.',
            'Не получаем доступ к создаваемому вами контенту.',
            'Не используем файлы cookie, пиксели отслеживания или отпечатки браузера.',
            'Не продаём, не сдаём в аренду и не обмениваем ваши данные.',
            'Не используем аналитические данные для рекламы или кросс-приложенческого отслеживания.',
          ],
        },
        {
          number: 6,
          id: 'security',
          title: 'Безопасность',
          paragraphs: [
            'Поскольку контент хранится локально, его защита обеспечивается механизмами безопасности iOS (изоляция приложений, шифрование файловой системы при включённом код-пароле). Рекомендуем использовать код-пароль и поддерживать актуальную версию iOS.',
          ],
        },
        {
          number: 7,
          id: 'deletion',
          title: 'Удаление данных',
          paragraphs: ['Вы полностью контролируете свои данные:'],
          list: [
            'Чтобы удалить все данные и настройки, достаточно <strong>удалить Приложение</strong> с устройства.',
            'Файлы, сохранённые вами вне Приложения, не удаляются автоматически. Вы можете удалить их вручную.',
          ],
        },
        {
          number: 8,
          id: 'children',
          title: 'Дети',
          paragraphs: [
            'Приложение не предназначено для детей младше 13 лет (или иного возраста, установленного законодательством вашей юрисдикции). Поскольку Приложение не собирает персональные данные и не требует учётной записи, оно осознанно не собирает данные о детях.',
          ],
        },
        {
          number: 9,
          id: 'changes',
          title: 'Изменения в настоящей Политике',
          paragraphs: [
            'Мы можем периодически обновлять настоящую Политику, чтобы отражать изменения в Приложении или в требованиях законодательства. Актуальная версия всегда доступна на этой странице, а дата «Последнее обновление» указывает, когда Политика была пересмотрена.',
          ],
        },
        {
          number: 10,
          id: 'contact',
          title: 'Контакты',
          paragraphs: [
            'По любым вопросам, связанным с настоящей Политикой конфиденциальности, вы можете связаться с Разработчиком по адресу:',
          ],
        },
      ],
      contactEmail: 'm.apps.support@icloud.com',
    },
  },

  'transit': {
    en: {
      appSlug: 'transit',
      lastUpdated: '2026-12-01',
      title: 'Privacy Policy for Transit',
      subtitle: 'A local-first intention app. No account. No backend.',
      intro: [
        '<strong>Transtit</strong> ("the App") is a diary application with local analytics, developed by <strong>Artem Klych</strong> (“Developer”, “we”, “us”). The App does not require an account, has no backend server, and stores your diary entries exclusively on your device.',
        'This Privacy Policy explains what information is processed when you use the App, where it is stored, and how you can control it.',
      ],
      sections: [
        {
          number: 1,
          id: 'summary',
          title: 'Summary',
          list: [
            '<strong>We do not collect the content you create.</strong> We have no access to your chains, notes, or any other information you enter into the App.',
            '<strong>We use a limited analytics SDK (AppMetrica) to understand technical usage.</strong> AppMetrica processes non-personalised technical data that cannot be used to identify you.',
            '<strong>We do not sell or share your data with third parties for advertising.</strong> The only third-party service integrated is AppMetrica, which acts as a data processor on our behalf.',
            '<strong>The App has no backend.</strong> It does not send your content to any server controlled by us.',
          ],
        },
        {
          number: 2,
          id: 'data-you-create',
          title: 'Data You Create and Where It Is Stored',
          paragraphs: ['The App processes data that you voluntarily create:'],
          list: [
            'Chain texts and card layouts;',
            'Event diary entries, dates, and notes;',
            'App settings (e.g., display preferences, theme).',
          ],
        },
        {
          number: 3,
          id: 'analytics',
          title: 'Analytics (AppMetrica)',
          paragraphs: [
            'We use <strong>AppMetrica</strong>, an analytics service provided by Yandex, to collect aggregated, non-personalised technical information about how the App is used. AppMetrica helps us understand app performance and improve the user experience.',
            '<strong>What AppMetrica may collect (by default):</strong> device information (OS version, device model, screen resolution), app usage data (launches, taps, session duration, in-app events), identifiers (a device-level identifier such as IDFA <strong>only if</strong> you have granted tracking permission via App Tracking Transparency), and diagnostic data (crash logs, performance metrics).',
            'AppMetrica does <strong>not</strong> collect the content of your chains or diary. According to Yandex, all data processed by AppMetrica is non-personalised and cannot be used to identify an individual user.',
            'You can disable the collection of analytics data at any time from the App\'s settings (e.g., a "Privacy" or "Analytics" toggle). When disabled, AppMetrica stops sending statistics from your device.',
          ],
          callout:
            'For more information about how Yandex processes data, please refer to the <a href="https://yandex.ru/legal/confidential/en/" target="_blank" rel="noopener noreferrer">Yandex Privacy Policy</a> and the <a href="https://yandex.com/legal/metrica_agreement/" target="_blank" rel="noopener noreferrer">AppMetrica Data Processing Agreement</a>.',
        },
        {
          number: 4,
          id: 'permissions',
          title: 'Permissions',
          paragraphs: [
            'The App does not request access to sensitive iOS permissions such as notifications, location, contacts, photos, or biometric authentication (Face ID / Touch ID). If future versions require any permission, it will be requested only when necessary for a specific feature, and you will be able to revoke it in iOS Settings.',
          ],
        },
        {
          number: 5,
          id: 'what-we-do-not-do',
          title: 'What We Do Not Do',
          list: [
            'We do not collect your name, email address, phone number, or any account information.',
            'We do not access the content you create in the App.',
            'We do not use cookies, tracking pixels, or fingerprinting.',
            'We do not sell, rent, or trade your data.',
            'We do not use analytics data for advertising or cross-app tracking (unless you explicitly grant tracking permission, in which case AppMetrica may use IDFA as described in Section 3).',
          ],
        },
        {
          number: 6,
          id: 'security',
          title: 'Security',
          paragraphs: [
            'Because your content is stored locally, its protection relies on iOS security mechanisms (app sandboxing, file-system encryption when a passcode is enabled). We recommend using a device passcode and keeping iOS up to date.',
          ],
        },
        {
          number: 7,
          id: 'deletion',
          title: 'Data Deletion',
          paragraphs: ['You have full control over your data:'],
          list: [
            'To delete all data and settings, simply <strong>delete the App</strong> from your device. This removes the App\'s local data.',
            'Files you have saved outside the App (e.g., in Files or shared to another app) are not deleted automatically. You can delete them manually.',
          ],
        },
        {
          number: 8,
          id: 'children',
          title: 'Children',
          paragraphs: [
            'The App is not directed to children under 9 (or the minimum age required by your jurisdiction). Because the App does not collect personal information and does not require an account, it does not knowingly collect data from children. If you believe a child has used the App, you can delete the App from the device.',
          ],
        },
        {
          number: 9,
          id: 'changes',
          title: 'Changes to This Policy',
          paragraphs: [
            'We may update this Privacy Policy from time to time to reflect changes in the App or legal requirements. The latest version will always be available at this page, and the "Last updated" date at the top will indicate when the policy was revised. If changes are material, we will endeavour to notify you through the App Store release notes.',
          ],
        },
        {
          number: 10,
          id: 'contact',
          title: 'Contact',
          paragraphs: [
            'If you have any questions about this Privacy Policy or privacy practices, please contact the Developer at:',
          ],
        },
      ],
      contactEmail: 'm.apps.support@icloud.com',
    },
    ru: {
      appSlug: 'transit',
      lastUpdated: '2026-12-01',
      title: 'Политика конфиденциальности «Транзит»',
      subtitle: 'Приложение, предназначенное для локального использования. Нет учетной записи. Нет серверной части.',
      intro: [
        '<strong>«Transtit»</strong> («Приложение») — это приложение для ведения дневника с локальной аналитикой, разработанное <strong>Artem Klych</strong> («Разработчик», «мы»). Приложение не требует создания учётной записи, не имеет серверной части (бэкенда) и хранит записи дневника исключительно на вашем устройстве.',
        'Настоящая Политика конфиденциальности объясняет, какие данные обрабатываются при использовании Приложения, где они хранятся и каким образом вы можете ими управлять.',
      ],
      sections: [
        {
          number: 1,
          id: 'summary',
          title: 'Краткое резюме',
          list: [
            '<strong>Мы не собираем создаваемый вами контент.</strong> У нас нет доступа к вашим цепочкам, заметкам и любым другим сведениям, которые вы вносите в Приложение.',
            '<strong>Мы используем ограниченный аналитический SDK (AppMetrica), чтобы понимать техническую статистику использования.</strong> AppMetrica обрабатывает обезличенные технические данные, которые не позволяют идентифицировать вас.',
            '<strong>Мы не продаём и не передаём ваши данные третьим лицам в рекламных целях.</strong> Единственный интегрированный сторонний сервис — AppMetrica, который действует как обработчик данных по нашему поручению.',
            '<strong>У Приложения нет бэкенда.</strong> Оно не отправляет ваш контент на какие-либо серверы, контролируемые нами.',
          ],
        },
        {
          number: 2,
          id: 'data-you-create',
          title: 'Какие данные вы создаёте и где они хранятся',
          paragraphs: ['Приложение работает с данными, которые вы создаёте добровольно:'],
          list: [
            'тексты цепочек и раскладки карт;',
            'записи дневника событий, даты и заметки;',
            'настройки Приложения (например, предпочтения по отображению, тема).',
          ],
        },
        {
          number: 3,
          id: 'analytics',
          title: 'Аналитика (AppMetrica)',
          paragraphs: [
            'Мы используем <strong>AppMetrica</strong> — сервис аналитики, предоставляемый компанией Яндекс, для сбора агрегированной обезличенной технической информации о том, как используется Приложение.',
            '<strong>Что AppMetrica может собирать (по умолчанию):</strong> информация об устройстве (версия ОС, модель, разрешение экрана), данные об использовании (запуски, нажатия, длительность сессий, события), идентификаторы (например, IDFA <strong>только если</strong> вы предоставили разрешение на отслеживание через App Tracking Transparency), диагностические данные (журналы сбоев, метрики).',
            'AppMetrica <strong>не</strong> собирает содержимое ваших цепочек или дневника. По данным Яндекса, вся информация, обрабатываемая AppMetrica, является обезличенной.',
            'Вы можете в любой момент отключить сбор аналитических данных в настройках Приложения (например, переключателем «Конфиденциальность» или «Аналитика»). После отключения AppMetrica перестаёт отправлять статистику с вашего устройства.',
          ],
          callout:
            'Подробнее о том, как Яндекс обрабатывает данные, см. в <a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">Политике конфиденциальности Яндекса</a> и <a href="https://yandex.ru/legal/metrica_agreement/" target="_blank" rel="noopener noreferrer">Условиях использования AppMetrica</a>.',
        },
        {
          number: 4,
          id: 'permissions',
          title: 'Разрешения iOS',
          paragraphs: [
            'Приложение не запрашивает доступ к чувствительным разрешениям iOS, таким как уведомления, геолокация, контакты, фотографии или биометрическая аутентификация (Face ID / Touch ID). Если в будущих версиях потребуется какое-либо разрешение, оно будет запрошено только при необходимости для конкретной функции.',
          ],
        },
        {
          number: 5,
          id: 'what-we-do-not-do',
          title: 'Чего мы не делаем',
          list: [
            'Не собираем ваше имя, адрес электронной почты, номер телефона или информацию об учётной записи.',
            'Не получаем доступ к создаваемому вами контенту.',
            'Не используем файлы cookie, пиксели отслеживания или отпечатки браузера.',
            'Не продаём, не сдаём в аренду и не обмениваем ваши данные.',
            'Не используем аналитические данные для рекламы или кросс-приложенческого отслеживания.',
          ],
        },
        {
          number: 6,
          id: 'security',
          title: 'Безопасность',
          paragraphs: [
            'Поскольку контент хранится локально, его защита обеспечивается механизмами безопасности iOS (изоляция приложений, шифрование файловой системы при включённом код-пароле). Рекомендуем использовать код-пароль и поддерживать актуальную версию iOS.',
          ],
        },
        {
          number: 7,
          id: 'deletion',
          title: 'Удаление данных',
          paragraphs: ['Вы полностью контролируете свои данные:'],
          list: [
            'Чтобы удалить все данные и настройки, достаточно <strong>удалить Приложение</strong> с устройства.',
            'Файлы, сохранённые вами вне Приложения, не удаляются автоматически. Вы можете удалить их вручную.',
          ],
        },
        {
          number: 8,
          id: 'children',
          title: 'Дети',
          paragraphs: [
            'Приложение не предназначено для детей младше 9 лет (или иного возраста, установленного законодательством вашей юрисдикции). Поскольку Приложение не собирает персональные данные и не требует учётной записи, оно осознанно не собирает данные о детях.',
          ],
        },
        {
          number: 9,
          id: 'changes',
          title: 'Изменения в настоящей Политике',
          paragraphs: [
            'Мы можем периодически обновлять настоящую Политику, чтобы отражать изменения в Приложении или в требованиях законодательства. Актуальная версия всегда доступна на этой странице, а дата «Последнее обновление» указывает, когда Политика была пересмотрена.',
          ],
        },
        {
          number: 10,
          id: 'contact',
          title: 'Контакты',
          paragraphs: [
            'По любым вопросам, связанным с настоящей Политикой конфиденциальности, вы можете связаться с Разработчиком по адресу:',
          ],
        },
      ],
      contactEmail: 'm.apps.support@icloud.com',
    },
  },
};

export const getPrivacyDoc = (slug: string, lang: Lang): PrivacyDoc | undefined =>
  privacyDocs[slug]?.[lang];