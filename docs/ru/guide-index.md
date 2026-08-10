---
layout: default
title: Модели, память и AI Brain
---

# Три вопроса, одна рабочая система

[Открыть интерактивную доску](../index.html) | [English](../guide-index.md)

На исходной Excalidraw-доске три отдельные темы. У каждой свой путь от вопроса к практическому решению.

## 1. Как выбирать модель?

Ни один рейтинг не выберет модель за вашу команду. Используйте публичные сравнения, чтобы составить короткий список, а затем проверяйте кандидатов на задачах с известными ответами, фиксированным бюджетом и явным ограничением по задержке.

- [Руководство по выбору модели](models/index.md)
- [Как сравнивать публичные сигналы](models/evidence-sources.md)
- [Как провести оценку на своих задачах](models/evaluation-workflow.md)

## 2. Сколько помнит LLM?

Контекстное окно - это временная рабочая память. Даже если весь текст формально помещается, длинный ввод, спрятанные факты, устаревшие записи и противоречия снижают надежность ответа.

- [Почему AI-агенты теряют нить](why-agents-forget.md)
- [Контекстное окно и долговечная память](memory/context-vs-memory.md)
- [Как проверить сбои памяти](memory/test-memory.md)

## 3. Зачем и как строить AI Brain?

Долговечный слой должен жить вне модели. Опишите авторитетные источники, сохраняйте решения, извлекайте небольшой фрагмент под конкретную задачу и давайте AI-агентам ограниченный набор инструментов вместе с измеримым результатом.

- [Архитектура из пяти слоев](architecture.md)
- [AI-агент, субагент, навык, плагин, коннектор и инструмент](brain/glossary.md)
- [Где должны храниться компоненты](brain/component-map.md)
- [Как находить и проверять репозитории GitHub](brain/find-github-repositories.md)
- [Как находить и проверять модели Hugging Face](brain/find-hugging-face-models.md)
- [Как подключать внешние сервисы](brain/connect-services.md)
- [Как собрать первый рабочий процесс](build-in-30-minutes.md)

## Материалы для скачивания

- [Исходная презентация о памяти, PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pptx)
- [Исходная презентация о памяти, PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/llm-memory-playbook.pdf)
- [Полная презентация по трем темам, PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain.pptx)
- [Полная презентация по трем темам, PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain.pdf)
- [Русская презентация, PowerPoint](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain-ru.pptx)
- [Русская презентация, PDF](https://github.com/vood/llm-memory-playbook/raw/main/deck/models-memory-brain-ru.pdf)

Во всех примерах используются вымышленные данные. Реальные корпоративные записи храните в закрытой системе с контролем доступа.
