---
layout: default
title: Авторитетность и свежесть источников
---

# Зафиксируйте, кто определяет истину для каждого поля

[Все три темы](../guide-index.md) | [English](../source-authority.md)

Авторитетность источника зависит от конкретного поля. ServiceTitan может определять статус визита, таблица - комментарий об исключении, а финансовая система - признанную выручку. Самая новая метка времени не отменяет эту иерархию.

Используйте манифест источников:

```yaml
sources:
  - id: field-service-jobs
    system: ServiceTitan
    authority_for:
      - technician_visit_status
      - installation_status
    owner: operations
    visibility: restricted
    observed_at: 2026-08-10
    freshness_expectation: daily
    status: active

  - id: ops-exceptions
    system: Google Sheets
    authority_for:
      - manual_exception_note
    not_authoritative_for:
      - installation_status
    owner: operations
    visibility: internal
    observed_at: 2026-08-10
    freshness_expectation: same_day
    status: active
```

## Даты означают разное

Отдельно отслеживайте дату события, дату создания документа, дату экспорта, дату наблюдения AI Brain и дату проверки человеком. Одно поле `updated_at` не может надежно передать все пять значений.

## Сохраняйте конфликты

Предположим, ServiceTitan показывает, что заказ запланирован, а операционная таблица сообщает об отсутствии оборудования. Покажите обе записи. Укажите, какие поля контролирует каждый источник. До назначения техника направьте операционный конфликт названному владельцу.

Не выбирайте молча запись только потому, что она упрощает задачу.

## Минимальные метаданные утверждения

```text
claim_id
entity_id
source_id
source_uri
owner
visibility
observed_at
valid_from
valid_to
last_verified
supersedes
confidence
```

W3C PROV-O предлагает формальный словарь для сущностей, действий, участников, версий, происхождения, времени и источников. Необязательно внедрять стандарт целиком, чтобы использовать его дисциплину.
