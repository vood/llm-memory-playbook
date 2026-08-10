const copy = {
  en: {
    brandTitle: "AI FIELD GUIDE",
    brandSub: "interactive board 01",
    navModels: "Models",
    navMemory: "Memory",
    navBrain: "AI Brain",
    searchLabel: "Search the board",
    searchPlaceholder: "Find a concept",
    zoneModelsTitle: "Choose a model",
    zoneModelsSub: "Compare signals. Decide on work you can score.",
    zoneMemoryTitle: "Know what LLMs remember",
    zoneMemorySub: "A long context window is still temporary working context.",
    zoneBrainTitle: "Build an AI Brain",
    zoneBrainSub: "Keep durable knowledge outside replaceable models and agents.",
    boardHint: "Drag the empty board to move. Scroll to zoom. Click any note.",
    resetView: "RESET",
    openGuide: "Open the practical guide",
    listKicker: "ACCESSIBLE INDEX",
    listTitle: "All concepts on one page",
    closeList: "BACK TO BOARD",
    status: "PUBLIC PLAYBOOK / AUG 2026",
    textIndex: "Text index",
    sourceCode: "Source on GitHub",
    topics: {
      models: "1. Choose a model",
      memory: "2. LLM memory",
      brain: "3. Build an AI Brain",
    },
  },
  ru: {
    brandTitle: "ПРАКТИКУМ ПО AI",
    brandSub: "интерактивная доска 01",
    navModels: "Модели",
    navMemory: "Память",
    navBrain: "AI Brain",
    searchLabel: "Поиск по доске",
    searchPlaceholder: "Найти понятие",
    zoneModelsTitle: "Выберите модель",
    zoneModelsSub: "Сравните сигналы. Решайте на задачах с проверяемым ответом.",
    zoneMemoryTitle: "Разберитесь с памятью LLM",
    zoneMemorySub: "Даже большой контекст остаётся временной рабочей областью.",
    zoneBrainTitle: "Постройте AI Brain",
    zoneBrainSub: "Храните знания отдельно от заменяемых моделей и агентов.",
    boardHint: "Тяните пустое поле, чтобы двигаться. Колесо меняет масштаб. Нажмите на заметку.",
    resetView: "СБРОС",
    openGuide: "Открыть практическое руководство",
    listKicker: "ТЕКСТОВЫЙ УКАЗАТЕЛЬ",
    listTitle: "Все понятия на одной странице",
    closeList: "ВЕРНУТЬСЯ К ДОСКЕ",
    status: "ПУБЛИЧНОЕ РУКОВОДСТВО / АВГ 2026",
    textIndex: "Текстовый указатель",
    sourceCode: "Исходники на GitHub",
    topics: {
      models: "1. Выбор модели",
      memory: "2. Память LLM",
      brain: "3. Построение AI Brain",
    },
  },
};

const nodes = [
  {
    id: "best-model",
    zone: "models",
    x: 450,
    y: 430,
    shape: "label",
    rotation: -1,
    kicker: { en: "START WITH THE JOB", ru: "НАЧНИТЕ С ЗАДАЧИ" },
    title: { en: "What does best mean?", ru: "Что значит лучшая?" },
    summary: {
      en: "Quality, cost, latency, availability, privacy, and tool support pull in different directions.",
      ru: "Качество, цена, задержка, доступность, приватность и инструменты требуют разных компромиссов.",
    },
    details: {
      en: [
        "Write the business task before opening a leaderboard. Name the answer format, acceptable error, latency ceiling, budget, data boundary, and required tools.",
        "A model is a candidate only if it meets every hard constraint. Public rankings help you find candidates. Your own test makes the decision.",
      ],
      ru: [
        "Сначала опишите бизнес-задачу. Зафиксируйте формат ответа, допустимую ошибку, предел задержки, бюджет, границы данных и нужные инструменты.",
        "Модель попадает в список кандидатов, только если проходит все жёсткие ограничения. Публичные рейтинги помогают искать. Решение принимает ваш тест.",
      ],
    },
    href: { en: "models/index.html", ru: "ru/models/index.html" },
  },
  {
    id: "openrouter",
    zone: "models",
    x: 150,
    y: 760,
    rotation: -2,
    kicker: { en: "PUBLIC SIGNAL 1", ru: "ПУБЛИЧНЫЙ СИГНАЛ 1" },
    title: { en: "Real usage", ru: "Реальное использование" },
    summary: {
      en: "OpenRouter rankings show what developers are actually calling, not whether a model fits your job.",
      ru: "OpenRouter показывает, какие модели реально вызывают разработчики, но не решает, какая подходит вашей задаче.",
    },
    details: {
      en: [
        "Use usage rankings to spot adoption, provider coverage, and fast-moving changes. Date every screenshot or note because the order changes.",
        "High usage can reflect price, access, novelty, or defaults. Treat it as a discovery signal, not a quality score.",
      ],
      ru: [
        "По рейтингу использования удобно замечать рост популярности, покрытие провайдеров и быстрые изменения. Всегда указывайте дату, потому что порядок меняется.",
        "Высокое использование может объясняться ценой, доступом, новизной или настройкой по умолчанию. Это сигнал для поиска, а не оценка качества.",
      ],
    },
    href: { en: "models/evidence-sources.html", ru: "ru/models/evidence-sources.html" },
  },
  {
    id: "benchmarks",
    zone: "models",
    x: 455,
    y: 770,
    rotation: 1.2,
    kicker: { en: "PUBLIC SIGNAL 2", ru: "ПУБЛИЧНЫЙ СИГНАЛ 2" },
    title: { en: "Benchmarks", ru: "Бенчмарки" },
    summary: {
      en: "Artificial Analysis and benchmark reports compare repeatable tests, usually under controlled settings.",
      ru: "Artificial Analysis и другие отчёты сравнивают повторяемые тесты, обычно в контролируемых условиях.",
    },
    details: {
      en: [
        "Check the dataset, prompt format, scoring rule, model snapshot, reasoning setting, and publication date. A single aggregate score hides task-level variation.",
        "Use benchmark results that resemble your workload. Ignore a mathematically impressive result if your job is tool reliability or Russian customer support.",
      ],
      ru: [
        "Проверьте датасет, формат запроса, правило оценки, версию модели, уровень рассуждения и дату публикации. Сводный балл скрывает разницу между задачами.",
        "Берите бенчмарки, похожие на вашу работу. Сильный математический результат мало говорит о надёжности инструментов или поддержке клиентов на русском.",
      ],
    },
    href: { en: "models/evidence-sources.html", ru: "ru/models/evidence-sources.html" },
  },
  {
    id: "blind-tests",
    zone: "models",
    x: 765,
    y: 755,
    rotation: -0.6,
    kicker: { en: "PUBLIC SIGNAL 3", ru: "ПУБЛИЧНЫЙ СИГНАЛ 3" },
    title: { en: "Blind comparisons", ru: "Слепые сравнения" },
    summary: {
      en: "Arena-style votes capture human preference without exposing model names during the comparison.",
      ru: "Arena собирает человеческие предпочтения, не показывая название модели во время сравнения.",
    },
    details: {
      en: [
        "Blind preference is useful for tone, perceived helpfulness, and broad quality. It still reflects the prompts and population that produced the votes.",
        "Check category-specific results. A global preference rank does not prove agent reliability, factual accuracy, or production economics.",
      ],
      ru: [
        "Слепые сравнения полезны для оценки стиля, удобства ответа и общего впечатления. Результат всё равно зависит от запросов и состава голосующих.",
        "Смотрите категории. Общий рейтинг предпочтений не доказывает надёжность агента, точность фактов или экономику в продакшене.",
      ],
    },
    href: { en: "models/evidence-sources.html", ru: "ru/models/evidence-sources.html" },
  },
  {
    id: "agent-tests",
    zone: "models",
    x: 220,
    y: 1110,
    rotation: 0.8,
    kicker: { en: "PUBLIC SIGNAL 4", ru: "ПУБЛИЧНЫЙ СИГНАЛ 4" },
    title: { en: "Agent task tests", ru: "Тесты агентных задач" },
    summary: {
      en: "Tool use, task completion, steerability, and recovery matter once the model can act.",
      ru: "Работа с инструментами, завершение задачи, управляемость и восстановление важны, когда модель начинает действовать.",
    },
    details: {
      en: [
        "Prefer tests that measure completed work and inspect traces. A fluent final answer can hide failed calls, skipped checks, or accidental writes.",
        "Retest with your tools and permissions. Agent performance depends on the surrounding runtime, not only the base model.",
      ],
      ru: [
        "Предпочитайте тесты, где оценивают завершённую работу и проверяют трассировку. Красивый ответ может скрыть сбойный вызов, пропущенную проверку или лишнюю запись.",
        "Повторите тест со своими инструментами и правами. Качество агента зависит не только от базовой модели, но и от среды выполнения.",
      ],
    },
    href: { en: "models/evidence-sources.html", ru: "ru/models/evidence-sources.html" },
  },
  {
    id: "hf-models",
    zone: "models",
    x: 535,
    y: 1125,
    shape: "terminal",
    rotation: -1,
    kicker: { en: "OPEN MODEL CATALOG", ru: "КАТАЛОГ ОТКРЫТЫХ МОДЕЛЕЙ" },
    title: { en: "Hugging Face", ru: "Hugging Face" },
    summary: {
      en: "Filter by task, license, language, framework, size, model card quality, and hardware fit.",
      ru: "Фильтруйте по задаче, лицензии, языку, фреймворку, размеру, карточке модели и доступному железу.",
    },
    details: {
      en: [
        "Read the model card before downloading weights. Check training data, intended use, limits, license, evaluation protocol, weight format, and whether custom remote code is required.",
        "Prefer safetensors, pin a full commit SHA, inspect unknown code, and run it with minimal permissions in an isolated environment.",
      ],
      ru: [
        "Перед загрузкой весов прочитайте карточку модели. Проверьте данные обучения, назначение, ограничения, лицензию, протокол оценки, формат весов и необходимость стороннего кода.",
        "Предпочитайте safetensors, закрепляйте полный SHA коммита, читайте неизвестный код и запускайте его изолированно с минимальными правами.",
      ],
    },
    href: { en: "brain/find-hugging-face-models.html", ru: "ru/brain/find-hugging-face-models.html" },
  },
  {
    id: "your-eval",
    zone: "models",
    x: 830,
    y: 1110,
    rotation: 1.4,
    kicker: { en: "DECISION EVIDENCE", ru: "ОСНОВА РЕШЕНИЯ" },
    title: { en: "Your acceptance test", ru: "Ваш приёмочный тест" },
    summary: {
      en: "Run the same 20 to 100 representative cases with known scoring rules.",
      ru: "Прогоните одинаковый набор из 20-100 рабочих примеров с известными правилами оценки.",
    },
    details: {
      en: [
        "Score correctness and required evidence first. Then record median and tail latency, total cost, tool failures, format failures, and human review time.",
        "Start with a strong model to establish the quality bar. Test smaller or faster candidates only after one configuration passes it.",
      ],
      ru: [
        "Сначала оцените правильность и наличие обязательных доказательств. Затем запишите медианную и хвостовую задержку, стоимость, ошибки инструментов, нарушения формата и время проверки человеком.",
        "Начните с сильной модели, чтобы задать планку качества. Сравнивайте более дешёвые и быстрые варианты после того, как одна конфигурация прошла порог.",
      ],
    },
    href: { en: "models/evaluation-workflow.html", ru: "ru/models/evaluation-workflow.html" },
  },
  {
    id: "model-choice",
    zone: "models",
    x: 475,
    y: 1510,
    shape: "label",
    rotation: -0.4,
    kicker: { en: "OUTPUT", ru: "РЕЗУЛЬТАТ" },
    title: { en: "Model policy", ru: "Политика выбора модели" },
    summary: {
      en: "Pin the winner, route by task, keep a fallback, and schedule the next evaluation.",
      ru: "Закрепите победителя, настройте маршрутизацию, оставьте резерв и назначьте следующую проверку.",
    },
    details: {
      en: [
        "Record the model and provider, snapshot or revision, reasoning setting, approved tasks, quality threshold, cost ceiling, fallback, and review date.",
        "Provider routing handles uptime, latency, and price for the same model. Model routing changes capability and must pass the evaluation again.",
      ],
      ru: [
        "Запишите модель и провайдера, версию или ревизию, уровень рассуждения, разрешённые задачи, порог качества, предел цены, резерв и дату пересмотра.",
        "Маршрутизация провайдеров управляет доступностью, задержкой и ценой одной модели. Смена модели меняет способности и требует нового теста.",
      ],
    },
    href: { en: "models/evaluation-workflow.html", ru: "ru/models/evaluation-workflow.html" },
  },
  {
    id: "working-context",
    zone: "memory",
    x: 1660,
    y: 430,
    shape: "label",
    rotation: 0.6,
    kicker: { en: "TEMPORARY STATE", ru: "ВРЕМЕННОЕ СОСТОЯНИЕ" },
    title: { en: "Context is working memory", ru: "Контекст - рабочая память" },
    summary: {
      en: "The model can use what is present now. That does not make the information durable or easy to retrieve.",
      ru: "Модель использует то, что доступно сейчас. Информация не становится долговременной или легко извлекаемой.",
    },
    details: {
      en: [
        "A context window limits how much input and output one run can hold. It does not create a reliable history across tasks.",
        "Applications provide durability through stored records, retrieval, summaries, and explicit state. Keep those mechanisms separate in your design.",
      ],
      ru: [
        "Контекстное окно ограничивает объём входа и выхода одного запуска. Оно не создаёт надёжную историю между задачами.",
        "Долговременность создаёт приложение: сохранённые записи, поиск, резюме и явное состояние. Не смешивайте эти механизмы.",
      ],
    },
    href: { en: "memory/context-vs-memory.html", ru: "ru/memory/context-vs-memory.html" },
  },
  {
    id: "context-window",
    zone: "memory",
    x: 1415,
    y: 775,
    rotation: -1.4,
    kicker: { en: "CAPACITY", ru: "ЁМКОСТЬ" },
    title: { en: "Context window", ru: "Контекстное окно" },
    summary: {
      en: "More tokens let a run carry more material. They do not guarantee recall or correct source choice.",
      ru: "Больше токенов позволяют загрузить больше материала, но не гарантируют воспроизведение или верный выбор источника.",
    },
    details: {
      en: [
        "Count system instructions, tool definitions, files, chat history, retrieved passages, and the expected output. All of them compete for the same budget.",
        "Keep stable instructions lean. Retrieve only the records needed for the current decision and preserve links back to the source.",
      ],
      ru: [
        "Системные инструкции, описания инструментов, файлы, история чата, найденные фрагменты и ожидаемый ответ расходуют общий бюджет.",
        "Держите постоянные инструкции короткими. Подгружайте только записи для текущего решения и сохраняйте ссылки на источник.",
      ],
    },
    href: { en: "memory/context-vs-memory.html", ru: "ru/memory/context-vs-memory.html" },
  },
  {
    id: "lost-middle",
    zone: "memory",
    x: 1715,
    y: 765,
    rotation: 1.1,
    kicker: { en: "POSITION", ru: "ПОЛОЖЕНИЕ" },
    title: { en: "Lost in the middle", ru: "Потеря в середине" },
    summary: {
      en: "Relevant facts buried inside long input can be harder to use than facts near the beginning or end.",
      ru: "Нужные факты внутри длинного ввода могут использоваться хуже, чем факты в начале или конце.",
    },
    details: {
      en: [
        "Liu and colleagues measured a position effect across long-context tasks. Models frequently performed best when the relevant item appeared near an edge.",
        "Do not solve this with ritual prompt placement alone. Use focused retrieval and tests that vary position and distractors.",
      ],
      ru: [
        "Лю и соавторы измерили влияние положения на задачах с длинным контекстом. Модели часто работали лучше, когда нужный фрагмент находился ближе к краю.",
        "Одной перестановки промпта недостаточно. Используйте точечный поиск и тесты с разным положением факта и отвлекающими фрагментами.",
      ],
    },
    href: { en: "why-agents-forget.html", ru: "ru/why-agents-forget.html" },
  },
  {
    id: "conflict-noise",
    zone: "memory",
    x: 2015,
    y: 780,
    rotation: -0.8,
    kicker: { en: "NOISE AND CONFLICT", ru: "ШУМ И ПРОТИВОРЕЧИЯ" },
    title: { en: "Everything competes", ru: "Всё конкурирует" },
    summary: {
      en: "Distractors, stale claims, aliases, and conflicting sources make the retrieval problem harder.",
      ru: "Шум, устаревшие утверждения, псевдонимы и конфликтующие источники усложняют поиск правильного ответа.",
    },
    details: {
      en: [
        "A model may see both versions of a fact without knowing which system is authoritative or which timestamp is current.",
        "Attach source, owner, observed date, visibility, and conflict status before asking an agent to act.",
      ],
      ru: [
        "Модель может увидеть две версии факта и не знать, какая система авторитетна и какая дата актуальна.",
        "До действия добавьте источник, владельца, дату наблюдения, уровень доступа и статус конфликта.",
      ],
    },
    href: { en: "source-authority.html", ru: "ru/source-authority.html" },
  },
  {
    id: "context-rot",
    zone: "memory",
    x: 1500,
    y: 1125,
    shape: "terminal",
    rotation: 0.5,
    kicker: { en: "MEASURED FAILURE", ru: "ИЗМЕРИМАЯ ОШИБКА" },
    title: { en: "Context rot", ru: "Деградация контекста" },
    summary: {
      en: "Chroma found that performance generally declined as controlled inputs grew longer across many tested models.",
      ru: "В тестах Chroma качество многих моделей в целом снижалось по мере роста контролируемого ввода.",
    },
    details: {
      en: [
        "Context rot is a performance description, not a claim that the model forgets like a person. The tokens may still be present while reliable use declines.",
        "Measure the effect on your own tasks. Add length, irrelevant passages, similar names, old facts, and direct contradictions one at a time.",
      ],
      ru: [
        "Деградация контекста описывает качество работы. Это не утверждение, что модель забывает как человек. Токены могут оставаться во вводе, а надёжность их использования падает.",
        "Измерьте эффект на своих задачах. По очереди добавляйте длину, лишние фрагменты, похожие названия, старые факты и прямые противоречия.",
      ],
    },
    href: { en: "why-agents-forget.html", ru: "ru/why-agents-forget.html" },
  },
  {
    id: "external-memory",
    zone: "memory",
    x: 1860,
    y: 1135,
    rotation: -1.1,
    kicker: { en: "DESIGN RESPONSE", ru: "АРХИТЕКТУРНЫЙ ОТВЕТ" },
    title: { en: "External memory", ru: "Внешняя память" },
    summary: {
      en: "Store durable records outside the prompt and retrieve a small, source-backed slice for each task.",
      ru: "Храните долговременные записи вне промпта и подгружайте небольшую часть со ссылками на источники.",
    },
    details: {
      en: [
        "Separate evidence, normalized knowledge, decisions, agent instructions, and task state. Each layer changes at a different rate and needs different controls.",
        "Summaries save space but can lose detail. Keep the source pointer and make conflicts visible instead of silently choosing one version.",
      ],
      ru: [
        "Разделяйте доказательства, нормализованные знания, решения, инструкции агента и состояние задачи. Эти слои меняются с разной скоростью и требуют разных правил.",
        "Резюме экономит место, но может потерять детали. Сохраняйте ссылку на источник и показывайте конфликты, не выбирая удобную версию молча.",
      ],
    },
    href: { en: "architecture.html", ru: "ru/architecture.html" },
  },
  {
    id: "memory-test",
    zone: "memory",
    x: 1680,
    y: 1510,
    shape: "label",
    rotation: 0.4,
    kicker: { en: "PROOF", ru: "ПРОВЕРКА" },
    title: { en: "Test retrieval, not vibes", ru: "Проверяйте поиск, а не впечатление" },
    summary: {
      en: "Use current, stale, conflicting, aliased, restricted, and missing-information cases.",
      ru: "Проверьте актуальные, устаревшие, конфликтующие, алиасные, закрытые и неполные данные.",
    },
    details: {
      en: [
        "A pass means the answer cites the correct evidence, states its date, notices material conflicts, respects visibility, and refuses to invent a missing fact.",
        "For actions, add approval and rollback checks. Task completion alone is not enough if the path was unsafe.",
      ],
      ru: [
        "Успех означает, что ответ ссылается на верное доказательство, указывает дату, замечает существенный конфликт, соблюдает доступ и не выдумывает отсутствующий факт.",
        "Для действий добавьте проверку подтверждения и отката. Завершённая задача не считается успехом, если путь был небезопасен.",
      ],
    },
    href: { en: "memory/test-memory.html", ru: "ru/memory/test-memory.html" },
  },
  {
    id: "brain-layer",
    zone: "brain",
    x: 2980,
    y: 430,
    shape: "label",
    rotation: -0.5,
    kicker: { en: "DURABLE LAYER", ru: "ДОЛГОВРЕМЕННЫЙ СЛОЙ" },
    title: { en: "The AI Brain", ru: "AI Brain" },
    summary: {
      en: "A versioned map of sources, entities, decisions, rules, permissions, workflows, and tests.",
      ru: "Версионируемая карта источников, сущностей, решений, правил, прав доступа, процессов и тестов.",
    },
    details: {
      en: [
        "The Brain does not replace CRM, Drive, ERP, analytics, or project tools. It records where authority lives and how agents should use it.",
        "Keep the durable layer readable by people, reviewable in Git, and independent of any one model or agent runtime.",
      ],
      ru: [
        "AI Brain не заменяет CRM, Drive, ERP, аналитику или трекер задач. Он фиксирует, где находится авторитетный источник и как агент должен его использовать.",
        "Долговременный слой должен читаться человеком, проверяться через Git и не зависеть от одной модели или среды агента.",
      ],
    },
    href: { en: "architecture.html", ru: "ru/architecture.html" },
  },
  {
    id: "knowledge-base",
    zone: "brain",
    x: 2680,
    y: 760,
    rotation: -1.2,
    kicker: { en: "DURABLE KNOWLEDGE", ru: "ДОЛГОВРЕМЕННЫЕ ЗНАНИЯ" },
    title: { en: "Knowledge base", ru: "База знаний" },
    summary: {
      en: "Definitions, source pointers, registries, decisions, workflows, and tests belong here.",
      ru: "Здесь лежат определения, ссылки на источники, реестры, решения, процессы и тесты.",
    },
    details: {
      en: [
        "Use versioned Markdown and YAML for the first version. Add a database or search service only when a measured bottleneck requires it.",
        "Store confidential records in approved private systems. A public repository should contain fictional examples and public sources only.",
      ],
      ru: [
        "Для первой версии достаточно версионируемых Markdown и YAML. Добавляйте базу данных или поисковый сервис после появления измеримой проблемы.",
        "Конфиденциальные записи храните в одобренных закрытых системах. В публичном репозитории должны быть только вымышленные примеры и открытые источники.",
      ],
    },
    href: { en: "brain/component-map.html", ru: "ru/brain/component-map.html" },
  },
  {
    id: "agent",
    zone: "brain",
    x: 2980,
    y: 740,
    rotation: 0.9,
    kicker: { en: "RUNTIME EXECUTOR", ru: "ИСПОЛНИТЕЛЬ В СРЕДЕ" },
    title: { en: "AI agent", ru: "AI-агент" },
    summary: {
      en: "A model plus instructions, context, tools, boundaries, and an outcome it can verify.",
      ru: "Модель с инструкциями, контекстом, инструментами, ограничениями и проверяемым результатом.",
    },
    details: {
      en: [
        "An agent is the executor, not the durable memory. Give it a focused job and the smallest tool surface that can finish it.",
        "Add another agent only for separate ownership, instructions, tools, permissions, context, or approval policy.",
      ],
      ru: [
        "Агент выполняет работу, но не является долговременной памятью. Дайте ему узкую задачу и минимальный набор инструментов для её завершения.",
        "Отдельный агент нужен при другой ответственности, инструкциях, инструментах, правах, контексте или политике подтверждения.",
      ],
    },
    href: { en: "brain/glossary.html", ru: "ru/brain/glossary.html" },
  },
  {
    id: "skill",
    zone: "brain",
    x: 3280,
    y: 760,
    rotation: -1.1,
    kicker: { en: "REUSABLE METHOD", ru: "ПОВТОРЯЕМЫЙ МЕТОД" },
    title: { en: "Skill", ru: "Навык" },
    summary: {
      en: "A focused folder with SKILL.md, optional scripts, references, and assets.",
      ru: "Папка с SKILL.md и при необходимости скриптами, справкой и шаблонами.",
    },
    details: {
      en: [
        "A skill explains how to perform one repeatable workflow. Codex can select it by description or you can invoke it explicitly with a dollar mention.",
        "Repository skills live under .agents/skills. Personal skills live under the user .agents/skills directory. Package a stable shared workflow as a plugin.",
      ],
      ru: [
        "Навык объясняет, как выполнять один повторяемый процесс. Codex может выбрать его по описанию или получить явный вызов через упоминание с символом доллара.",
        "Навыки репозитория лежат в .agents/skills. Личные навыки лежат в пользовательской папке .agents/skills. Стабильный общий процесс можно упаковать в плагин.",
      ],
    },
    href: { en: "brain/component-map.html", ru: "ru/brain/component-map.html" },
  },
  {
    id: "subagent",
    zone: "brain",
    x: 2680,
    y: 1085,
    rotation: 0.8,
    kicker: { en: "BOUNDED DELEGATION", ru: "ОГРАНИЧЕННОЕ ДЕЛЕГИРОВАНИЕ" },
    title: { en: "Subagent", ru: "Субагент" },
    summary: {
      en: "A delegated agent handles one independent part and returns a condensed result.",
      ru: "Вспомогательный агент выполняет независимую часть работы и возвращает сжатый результат.",
    },
    details: {
      en: [
        "Use subagents for parallel exploration, tests, source review, or other bounded work. Keep requirements and final decisions in the main thread.",
        "Parallel read-heavy work is easier to coordinate. Parallel edits can conflict, so divide ownership by file or wait before writing.",
      ],
      ru: [
        "Используйте субагентов для параллельного поиска, тестов, проверки источников и другой ограниченной работы. Требования и итоговые решения оставляйте в основном потоке.",
        "Параллельное чтение координировать проще. Одновременные правки могут конфликтовать, поэтому делите файлы или дождитесь завершения исследования.",
      ],
    },
    href: { en: "brain/glossary.html", ru: "ru/brain/glossary.html" },
  },
  {
    id: "plugin",
    zone: "brain",
    x: 2985,
    y: 1080,
    rotation: -0.6,
    kicker: { en: "INSTALLABLE PACKAGE", ru: "УСТАНАВЛИВАЕМЫЙ ПАКЕТ" },
    title: { en: "Plugin", ru: "Плагин" },
    summary: {
      en: "An installable bundle can include skills, connector definitions, MCP tools, and optional UI.",
      ru: "Устанавливаемый пакет может содержать навыки, коннекторы, MCP-инструменты и интерфейс.",
    },
    details: {
      en: [
        "Start with a local skill while the workflow changes. Build a plugin when a team needs to install a stable capability or when the workflow needs a connected service.",
        "A minimal plugin has .codex-plugin/plugin.json plus one or more folders under skills. Test it in a local marketplace before wider distribution.",
      ],
      ru: [
        "Пока процесс меняется, начните с локального навыка. Плагин нужен, когда команда должна установить стабильную возможность или процесс требует подключения к сервису.",
        "Минимальный плагин содержит .codex-plugin/plugin.json и одну или несколько папок в skills. Перед распространением проверьте его через локальный каталог.",
      ],
    },
    href: { en: "brain/component-map.html", ru: "ru/brain/component-map.html" },
  },
  {
    id: "connector",
    zone: "brain",
    x: 3290,
    y: 1095,
    shape: "terminal",
    rotation: 0.8,
    kicker: { en: "SERVICE BOUNDARY", ru: "ГРАНИЦА СЕРВИСА" },
    title: { en: "Connector / MCP", ru: "Коннектор / MCP" },
    summary: {
      en: "The model receives named tools and resources without learning each service protocol from scratch.",
      ru: "Модель получает именованные инструменты и ресурсы, не изучая протокол каждого сервиса с нуля.",
    },
    details: {
      en: [
        "Use an approved plugin or connector when one exists. For custom work, expose a narrow MCP or API surface with minimal scopes, clear descriptions, pagination, and rate-limit handling.",
        "Begin read-only. Require human approval for external writes, money movement, deletion, publication, or permission changes. Keep credentials out of Git.",
      ],
      ru: [
        "Если доступен одобренный плагин или коннектор, начните с него. Для собственной интеграции откройте узкий MCP или API-интерфейс с минимальными правами, понятными описаниями, пагинацией и обработкой лимитов.",
        "Начинайте в режиме чтения. Запись во внешний сервис, платежи, удаление, публикация и изменение прав требуют подтверждения человеком. Не храните секреты в Git.",
      ],
    },
    href: { en: "brain/connect-services.html", ru: "ru/brain/connect-services.html" },
  },
  {
    id: "github-repos",
    zone: "brain",
    x: 2700,
    y: 1415,
    shape: "terminal",
    rotation: -0.7,
    kicker: { en: "REUSE CODE CAREFULLY", ru: "ПЕРЕИСПОЛЬЗУЙТЕ КОД ОСТОРОЖНО" },
    title: { en: "GitHub repositories", ru: "Репозитории GitHub" },
    summary: {
      en: "Search by problem, language, license, activity, and code evidence. Stars only build the shortlist.",
      ru: "Ищите по задаче, языку, лицензии, активности и реальному коду. Звёзды только формируют список кандидатов.",
    },
    details: {
      en: [
        "Check README, LICENSE, releases, recent meaningful commits, tests, CI, security policy, issue response, install scripts, dependencies, and provenance of release artifacts.",
        "Pin a tag or commit. Read unknown installers before running them and test in a sandbox with the smallest token scopes.",
      ],
      ru: [
        "Проверьте README, LICENSE, релизы, свежие содержательные коммиты, тесты, CI, политику безопасности, ответы на issues, установочные скрипты, зависимости и происхождение артефактов.",
        "Закрепите тег или коммит. Прочитайте неизвестный установщик до запуска и тестируйте в песочнице с минимальными правами токена.",
      ],
    },
    href: { en: "brain/find-github-repositories.html", ru: "ru/brain/find-github-repositories.html" },
  },
  {
    id: "plan-goal",
    zone: "brain",
    x: 3010,
    y: 1410,
    rotation: 1,
    kicker: { en: "TASK CONTRACT", ru: "КОНТРАКТ ЗАДАЧИ" },
    title: { en: "Plan, goal, done", ru: "План, цель, готовность" },
    summary: {
      en: "The plan names the steps. The goal names the result. The done condition proves it exists.",
      ru: "План задаёт шаги. Цель задаёт результат. Критерий готовности доказывает, что результат получен.",
    },
    details: {
      en: [
        "Add authoritative sources, constraints, approvals, required evidence, and the expected output. The agent should stop when approval or missing authority blocks safe progress.",
        "A concrete done condition can be inspected by someone else: a booked itinerary, a passing test, a reconciled report, or a committed file with validation evidence.",
      ],
      ru: [
        "Добавьте авторитетные источники, ограничения, подтверждения, обязательные доказательства и формат результата. Агент должен остановиться, если для безопасного продолжения не хватает подтверждения или полномочий.",
        "Проверяемый критерий готовности виден другому человеку: подтверждённый маршрут, прошедший тест, сверенный отчёт или зафиксированный файл с результатами проверки.",
      ],
    },
    href: { en: "plans-goals.html", ru: "ru/plans-goals.html" },
  },
  {
    id: "first-workflow",
    zone: "brain",
    x: 3300,
    y: 1430,
    rotation: -1.4,
    kicker: { en: "30-MINUTE START", ru: "СТАРТ ЗА 30 МИНУТ" },
    title: { en: "One useful workflow", ru: "Один полезный процесс" },
    summary: {
      en: "Choose one recurring decision, map three to five sources, write the contract, and test ugly cases.",
      ru: "Выберите одно повторяемое решение, нанесите 3-5 источников, запишите контракт и проверьте сложные случаи.",
    },
    details: {
      en: [
        "Do not start with a company-wide ingestion platform. Build the smallest folder that helps one agent make one decision with traceable evidence.",
        "Test current, stale, conflicting, aliased, restricted, and missing data. Record the gaps instead of filling them with a plausible answer.",
      ],
      ru: [
        "Не начинайте с платформы, которая загружает все данные компании. Соберите минимальную папку, чтобы один агент принимал одно решение с проверяемыми доказательствами.",
        "Проверьте актуальные, устаревшие, конфликтующие, алиасные, закрытые и неполные данные. Запишите пробелы, не заполняя их правдоподобной выдумкой.",
      ],
    },
    href: { en: "build-in-30-minutes.html", ru: "ru/build-in-30-minutes.html" },
  },
  {
    id: "verified-outcome",
    zone: "brain",
    x: 2980,
    y: 1740,
    shape: "label",
    rotation: 0.4,
    kicker: { en: "OUTPUT", ru: "РЕЗУЛЬТАТ" },
    title: { en: "Verified outcome", ru: "Проверенный результат" },
    summary: {
      en: "Evidence, as-of date, conflicts, approval state, and proof of completion travel with the answer.",
      ru: "Ответ содержит доказательства, дату, конфликты, статус подтверждения и доказательство завершения.",
    },
    details: {
      en: [
        "The operating model changes from asking for fluent answers to managing data, decisions, permissions, and measurable outcomes for agents.",
        "Keep the Brain portable. Models, providers, runtimes, and connector implementations will change sooner than the company knowledge they use.",
      ],
      ru: [
        "Рабочая модель меняется: вместо запроса красивого ответа команда управляет данными, решениями, правами и измеримыми результатами агентов.",
        "Сохраняйте AI Brain переносимым. Модели, провайдеры, среды и реализации коннекторов меняются быстрее корпоративных знаний.",
      ],
    },
    href: { en: "test-and-maintain.html", ru: "ru/test-and-maintain.html" },
  },
];

const connections = [
  ["best-model", "openrouter", "models"],
  ["best-model", "benchmarks", "models"],
  ["best-model", "blind-tests", "models"],
  ["openrouter", "your-eval", "models"],
  ["benchmarks", "your-eval", "models"],
  ["blind-tests", "your-eval", "models"],
  ["agent-tests", "your-eval", "models"],
  ["hf-models", "your-eval", "models"],
  ["your-eval", "model-choice", "models"],
  ["working-context", "context-window", "memory"],
  ["working-context", "lost-middle", "memory"],
  ["working-context", "conflict-noise", "memory"],
  ["context-window", "context-rot", "memory"],
  ["lost-middle", "context-rot", "memory"],
  ["conflict-noise", "external-memory", "memory"],
  ["context-rot", "external-memory", "memory"],
  ["external-memory", "memory-test", "memory"],
  ["memory-test", "brain-layer", "memory"],
  ["brain-layer", "knowledge-base", "brain"],
  ["brain-layer", "agent", "brain"],
  ["brain-layer", "skill", "brain"],
  ["knowledge-base", "agent", "brain"],
  ["agent", "subagent", "brain"],
  ["skill", "plugin", "brain"],
  ["plugin", "connector", "brain"],
  ["github-repos", "plugin", "brain"],
  ["plan-goal", "agent", "brain"],
  ["connector", "first-workflow", "brain"],
  ["github-repos", "first-workflow", "brain"],
  ["plan-goal", "first-workflow", "brain"],
  ["first-workflow", "verified-outcome", "brain"],
];

const viewport = document.querySelector("#board-viewport");
const world = document.querySelector("#board-world");
const nodeLayer = document.querySelector("#nodes-layer");
const connectorLayer = document.querySelector("#connector-paths");
const drawer = document.querySelector("#detail-drawer");
const drawerTitle = document.querySelector("#drawer-title");
const drawerKicker = document.querySelector("#drawer-kicker");
const drawerSummary = document.querySelector("#drawer-summary");
const drawerBody = document.querySelector("#drawer-body");
const drawerLink = document.querySelector("#drawer-link");
const zoomValue = document.querySelector("#zoom-value");
const miniViewport = document.querySelector("#mini-viewport");
const searchInput = document.querySelector("#board-search");
const listView = document.querySelector("#list-view");
const listContent = document.querySelector("#list-content");
const listToggle = document.querySelector("#list-toggle");

const camera = {
  x: 20,
  y: -60,
  scale: window.innerWidth < 720 ? 0.5 : 0.65,
};

let language = new URLSearchParams(window.location.search).get("lang") || localStorage.getItem("board-language") || "en";
if (!copy[language]) language = "en";
let activeNode = null;
let activeTrigger = null;
let pointerState = null;

function renderNodes() {
  nodeLayer.replaceChildren();
  for (const node of nodes) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "board-node";
    button.id = `node-${node.id}`;
    button.dataset.node = node.id;
    button.dataset.zone = node.zone;
    button.dataset.shape = node.shape || "note";
    button.setAttribute("aria-controls", "detail-drawer");
    button.setAttribute("aria-expanded", String(activeNode === node.id));
    button.style.left = `${node.x}px`;
    button.style.top = `${node.y}px`;
    button.style.transform = `rotate(${node.rotation || 0}deg)`;

    const kicker = document.createElement("span");
    kicker.className = "node-kicker";
    kicker.textContent = node.kicker[language];
    const title = document.createElement("span");
    title.className = "node-title";
    title.textContent = node.title[language];
    const summary = document.createElement("span");
    summary.className = "node-summary";
    summary.textContent = node.summary[language];
    button.append(kicker, title, summary);
    button.addEventListener("click", () => openNode(node.id));
    nodeLayer.append(button);
  }
  requestAnimationFrame(renderConnectors);
  renderList();
}

function edgePoint(from, to) {
  const a = {
    x: from.offsetLeft,
    y: from.offsetTop,
    width: from.offsetWidth,
    height: from.offsetHeight,
  };
  const b = {
    x: to.offsetLeft,
    y: to.offsetTop,
    width: to.offsetWidth,
    height: to.offsetHeight,
  };
  const ac = { x: a.x + a.width / 2, y: a.y + a.height / 2 };
  const bc = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  const dx = bc.x - ac.x;
  const dy = bc.y - ac.y;
  if (Math.abs(dx) > Math.abs(dy)) {
    return {
      start: { x: dx > 0 ? a.x + a.width : a.x, y: ac.y },
      end: { x: dx > 0 ? b.x : b.x + b.width, y: bc.y },
      horizontal: true,
    };
  }
  return {
    start: { x: ac.x, y: dy > 0 ? a.y + a.height : a.y },
    end: { x: bc.x, y: dy > 0 ? b.y : b.y + b.height },
    horizontal: false,
  };
}

function renderConnectors() {
  connectorLayer.replaceChildren();
  for (const [fromId, toId, zone] of connections) {
    const from = document.querySelector(`#node-${fromId}`);
    const to = document.querySelector(`#node-${toId}`);
    if (!from || !to) continue;
    const edge = edgePoint(from, to);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const { start, end, horizontal } = edge;
    if (horizontal) {
      const bend = Math.max(70, Math.abs(end.x - start.x) * 0.42);
      const direction = end.x > start.x ? 1 : -1;
      path.setAttribute("d", `M ${start.x} ${start.y} C ${start.x + bend * direction} ${start.y}, ${end.x - bend * direction} ${end.y}, ${end.x} ${end.y}`);
    } else {
      const bend = Math.max(70, Math.abs(end.y - start.y) * 0.42);
      const direction = end.y > start.y ? 1 : -1;
      path.setAttribute("d", `M ${start.x} ${start.y} C ${start.x} ${start.y + bend * direction}, ${end.x} ${end.y - bend * direction}, ${end.x} ${end.y}`);
    }
    path.dataset.zone = zone;
    connectorLayer.append(path);
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("board-language", language);
  document.documentElement.lang = language;
  document.title = language === "ru" ? "Модели, память и AI Brain" : "Models, Memory, and the AI Brain";
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (copy[language][key]) element.textContent = copy[language][key];
  });
  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    const key = element.dataset.placeholder;
    if (copy[language][key]) element.placeholder = copy[language][key];
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  renderNodes();
  if (activeNode) openNode(activeNode, false, false);
}

function openNode(id, updateHash = true, moveFocus = true) {
  const node = nodes.find((item) => item.id === id);
  if (!node) return;
  if (document.activeElement?.classList?.contains("board-node")) {
    activeTrigger = document.activeElement;
  }
  activeNode = id;
  document.querySelectorAll(".board-node").forEach((element) => {
    element.classList.toggle("is-active", element.dataset.node === id);
    element.setAttribute("aria-expanded", String(element.dataset.node === id));
  });
  drawerKicker.textContent = node.kicker[language];
  drawerTitle.textContent = node.title[language];
  drawerSummary.textContent = node.summary[language];
  drawerBody.replaceChildren();
  node.details[language].forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    drawerBody.append(paragraph);
  });
  drawerLink.href = node.href[language];
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  if (updateHash) history.replaceState(null, "", `#${id}`);
  if (moveFocus) {
    drawerTitle.tabIndex = -1;
    window.setTimeout(() => drawerTitle.focus(), 230);
  }
}

function closeDrawer(updateHash = true, restoreFocus = true) {
  activeNode = null;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".board-node").forEach((element) => {
    element.classList.remove("is-active");
    element.setAttribute("aria-expanded", "false");
  });
  if (updateHash && location.hash) history.replaceState(null, "", `${location.pathname}${location.search}`);
  if (restoreFocus && activeTrigger?.isConnected) activeTrigger.focus();
  activeTrigger = null;
}

function applyCamera() {
  world.style.transform = `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`;
  zoomValue.value = `${Math.round(camera.scale * 100)}%`;
  zoomValue.textContent = `${Math.round(camera.scale * 100)}%`;

  const mapWidth = 184;
  const mapHeight = 104;
  const worldWidth = 3800;
  const worldHeight = 2100;
  const left = Math.max(0, -camera.x / camera.scale);
  const top = Math.max(0, -camera.y / camera.scale);
  const width = Math.min(worldWidth, viewport.clientWidth / camera.scale);
  const height = Math.min(worldHeight, viewport.clientHeight / camera.scale);
  miniViewport.style.left = `${(left / worldWidth) * mapWidth}px`;
  miniViewport.style.top = `${(top / worldHeight) * mapHeight}px`;
  miniViewport.style.width = `${Math.max(12, (width / worldWidth) * mapWidth)}px`;
  miniViewport.style.height = `${Math.max(10, (height / worldHeight) * mapHeight)}px`;
}

function zoomAt(clientX, clientY, nextScale) {
  const bounded = Math.min(1.4, Math.max(0.28, nextScale));
  const rect = viewport.getBoundingClientRect();
  const pointX = clientX - rect.left;
  const pointY = clientY - rect.top;
  const worldX = (pointX - camera.x) / camera.scale;
  const worldY = (pointY - camera.y) / camera.scale;
  camera.x = pointX - worldX * bounded;
  camera.y = pointY - worldY * bounded;
  camera.scale = bounded;
  applyCamera();
}

function focusZone(zone, scale = null) {
  const centers = {
    models: { x: 630, y: 930 },
    memory: { x: 1900, y: 930 },
    brain: { x: 3170, y: 930 },
  };
  const target = centers[zone];
  const nextScale = scale || (window.innerWidth < 720 ? 0.52 : 0.66);
  camera.scale = nextScale;
  camera.x = viewport.clientWidth / 2 - target.x * nextScale;
  camera.y = viewport.clientHeight / 2 - target.y * nextScale;
  world.style.transition = "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)";
  applyCamera();
  window.setTimeout(() => {
    world.style.transition = "none";
  }, 380);
  document.querySelectorAll("[data-jump]").forEach((button) => {
    button.setAttribute("aria-current", String(button.dataset.jump === zone));
  });
}

function renderList() {
  listContent.replaceChildren();
  for (const zone of ["models", "memory", "brain"]) {
    const column = document.createElement("section");
    column.className = "list-column";
    column.dataset.zone = zone;
    const heading = document.createElement("h3");
    heading.textContent = copy[language].topics[zone];
    column.append(heading);
    nodes.filter((node) => node.zone === zone).forEach((node) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "list-item";
      const strong = document.createElement("strong");
      strong.textContent = node.title[language];
      const small = document.createElement("small");
      small.textContent = node.summary[language];
      button.append(strong, small);
      button.addEventListener("click", () => {
        closeList();
        focusZone(zone);
        window.setTimeout(() => openNode(node.id), 250);
      });
      column.append(button);
    });
    listContent.append(column);
  }
}

function openList() {
  listView.classList.add("is-open");
  listView.setAttribute("aria-hidden", "false");
  listToggle.setAttribute("aria-pressed", "true");
  document.querySelector("#list-close").focus();
}

function closeList() {
  listView.classList.remove("is-open");
  listView.setAttribute("aria-hidden", "true");
  listToggle.setAttribute("aria-pressed", "false");
}

function runSearch() {
  const query = searchInput.value.trim().toLocaleLowerCase(language);
  let firstMatch = null;
  document.querySelectorAll(".board-node").forEach((element) => {
    const node = nodes.find((item) => item.id === element.dataset.node);
    const haystack = [node.title[language], node.summary[language], ...node.details[language]].join(" ").toLocaleLowerCase(language);
    const matches = !query || haystack.includes(query);
    element.classList.toggle("is-muted", Boolean(query) && !matches);
    element.classList.toggle("is-match", Boolean(query) && matches);
    if (query && matches && !firstMatch) firstMatch = node;
  });
  if (firstMatch) focusZone(firstMatch.zone, window.innerWidth < 720 ? 0.55 : 0.74);
}

viewport.addEventListener("pointerdown", (event) => {
  if (event.target.closest(".board-node, .zoom-controls, .board-hint")) return;
  viewport.setPointerCapture(event.pointerId);
  pointerState = {
    id: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    cameraX: camera.x,
    cameraY: camera.y,
  };
  viewport.classList.add("is-dragging");
});

viewport.addEventListener("pointermove", (event) => {
  if (!pointerState || pointerState.id !== event.pointerId) return;
  camera.x = pointerState.cameraX + event.clientX - pointerState.startX;
  camera.y = pointerState.cameraY + event.clientY - pointerState.startY;
  applyCamera();
});

function endPointer(event) {
  if (!pointerState || pointerState.id !== event.pointerId) return;
  pointerState = null;
  viewport.classList.remove("is-dragging");
}

viewport.addEventListener("pointerup", endPointer);
viewport.addEventListener("pointercancel", endPointer);
viewport.addEventListener("wheel", (event) => {
  event.preventDefault();
  const factor = Math.exp(-event.deltaY * 0.0012);
  zoomAt(event.clientX, event.clientY, camera.scale * factor);
}, { passive: false });

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => focusZone(button.dataset.jump));
});

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

document.querySelector("#zoom-in").addEventListener("click", () => {
  const rect = viewport.getBoundingClientRect();
  zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, camera.scale * 1.18);
});

document.querySelector("#zoom-out").addEventListener("click", () => {
  const rect = viewport.getBoundingClientRect();
  zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, camera.scale / 1.18);
});

document.querySelector("#zoom-reset").addEventListener("click", () => focusZone("models"));
document.querySelector("#drawer-close").addEventListener("click", closeDrawer);
document.querySelector("#list-toggle").addEventListener("click", openList);
document.querySelector("#list-close").addEventListener("click", closeList);
document.querySelector("#board-hint button").addEventListener("click", () => {
  document.querySelector("#board-hint").classList.add("is-hidden");
});
searchInput.addEventListener("input", runSearch);

document.addEventListener("keydown", (event) => {
  const typing = /input|textarea/i.test(document.activeElement.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    searchInput.focus();
    return;
  }
  if (event.key === "Escape") {
    searchInput.value = "";
    runSearch();
    closeDrawer();
    closeList();
    viewport.focus();
    return;
  }
  if (typing) return;
  const rect = viewport.getBoundingClientRect();
  if (event.key === "+" || event.key === "=") zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, camera.scale * 1.15);
  if (event.key === "-") zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, camera.scale / 1.15);
  if (event.key === "0") focusZone("models");
  if (event.key === "ArrowLeft") camera.x += 70;
  if (event.key === "ArrowRight") camera.x -= 70;
  if (event.key === "ArrowUp") camera.y += 70;
  if (event.key === "ArrowDown") camera.y -= 70;
  applyCamera();
});

window.addEventListener("resize", () => {
  renderConnectors();
  applyCamera();
});

setLanguage(language);
const initialNode = location.hash ? nodes.find((node) => node.id === location.hash.slice(1)) : null;
if (initialNode) {
  focusZone(initialNode.zone);
  openNode(initialNode.id, false, false);
} else {
  focusZone("models");
  if (window.matchMedia("(max-width: 720px)").matches && new URLSearchParams(location.search).get("view") !== "map") {
    openList();
  }
}

window.addEventListener("hashchange", () => {
  const node = nodes.find((item) => item.id === location.hash.slice(1));
  if (node) {
    focusZone(node.zone);
    openNode(node.id, false, false);
  } else if (activeNode) {
    closeDrawer(false, false);
  }
});
