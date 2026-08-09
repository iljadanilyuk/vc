const BILLING = Object.freeze({
  SHEETS: {
    PANEL: 'Панель',
    COMPANY: 'Компания',
    CLIENTS: 'Клиенты',
    CONTRACTS: 'Договоры',
    SERVICES: 'Услуги',
    DOCUMENTS: 'Документы',
    PAYMENTS: 'Оплаты',
    SETTINGS: 'Настройки',
    TELEGRAM: 'Telegram чаты',
    SYSTEM_LOG: 'Системный журнал',
  },
  TELEGRAM_TOKEN_PROPERTY: 'TELEGRAM_BOT_TOKEN',
  TELEGRAM_OFFSET_PROPERTY: 'TELEGRAM_UPDATE_OFFSET',
  DELIVERY_AUDIT_OUTBOX_PROPERTY: 'TELEGRAM_DELIVERY_AUDIT_OUTBOX',
  REMINDER_ENABLED_PROPERTY: 'PAYMENT_REMINDERS_ENABLED',
  REMINDER_SPREADSHEET_ID_PROPERTY: 'PAYMENT_REMINDERS_SPREADSHEET_ID',
  REMINDER_EPOCH_PROPERTY: 'PAYMENT_REMINDERS_EPOCH',
  REMINDER_ENABLED_AT_PROPERTY: 'PAYMENT_REMINDERS_ENABLED_AT',
  REMINDER_ACTIVE_TRIGGER_UID_PROPERTY: 'PAYMENT_REMINDERS_ACTIVE_TRIGGER_UID',
  REMINDER_TRIGGER_ASSIGNED_AT_PROPERTY: 'PAYMENT_REMINDERS_TRIGGER_ASSIGNED_AT',
  REMINDER_HEARTBEAT_PROPERTY: 'PAYMENT_REMINDERS_HEARTBEAT',
  REMINDER_TRIGGER_HANDLER: 'processPaymentReminders',
  DEFAULT_TIMEZONE: 'Europe/Minsk',
  DOCUMENT_COLUMN_COUNT: 28,
  SEND_INTENT: 'ОТПРАВКА НАЧАТА',
  REMINDER_INTENT: 'НАПОМИНАНИЕ НАЧАТО',
  MANUAL_DELIVERY_ID: 'ПОДТВЕРЖДЕНО ВРУЧНУЮ',
  REMINDER_DELAY_MS: 48 * 60 * 60 * 1000,
  REMINDER_MAX_RATE_LIMIT_SLEEP_SECONDS: 10,
  REMINDER_STALE_HEARTBEAT_MS: 3 * 60 * 60 * 1000,
  MAX_ITEMS: 2,
  STALE_OPERATION_MINUTES: 15,
  MIN_PDF_BYTES: 5000,
  PDF_EXPORT_DELAYS_MS: [500, 1000, 2000, 4000],
  STATUS: {
    CREATING: 'СОЗДАЕТСЯ',
    READY: 'ГОТОВО',
    ERROR: 'ОШИБКА',
  },
  TELEGRAM_STATUS: {
    WAITING: 'ОЖИДАЕТ',
    PARTIAL: 'ЧАСТИЧНО',
    SENT: 'ОТПРАВЛЕНО',
    ERROR: 'ОШИБКА',
    NOT_CONFIGURED: 'НЕ НАСТРОЕН',
    UNCERTAIN: 'НЕОПРЕДЕЛЕННО',
  },
  REMINDER_STATUS: {
    WAITING: 'ОЖИДАЕТ',
    SENT: 'ОТПРАВЛЕНО',
    PAID: 'ОТМЕНЕНО ОПЛАТОЙ',
    ERROR: 'ОШИБКА',
    UNCERTAIN: 'НЕОПРЕДЕЛЕННО',
    NOT_CONFIGURED: 'НЕ НАСТРОЕН',
  },
  REMINDER_COLUMNS: {
    PAID: 22,
    DUE_AT: 23,
    STATUS: 24,
    MESSAGE_ID: 25,
    SENT_AT: 26,
    ERROR: 27,
    EPOCH: 28,
  },
  HEADERS: {
    CLIENTS: ['Активен', 'Код', 'Короткое имя', 'Юридическое наименование', 'УНП', 'Юридический адрес', 'Расчётный счёт', 'Банк', 'Договор №', 'Дата договора', 'Директор заказчика', 'Telegram chat_id', 'Telegram topic_id', 'Итого в месяц'],
    CONTRACTS: ['ID договора', 'Код клиента', 'Номер', 'Дата договора', 'Действует с', 'Действует до', 'Основной для выставления', 'Статус', 'Срок оплаты, дней', 'Ссылка на скан', 'Комментарий'],
    SERVICES: ['Код клиента', 'Порядок', 'Наименование услуги', 'Ед.', 'Количество', 'Цена, BYN', 'Сумма, BYN'],
    DOCUMENTS: ['Ключ', 'Период', 'Код клиента', 'Клиент', 'Номер', 'Дата', 'Сумма, BYN', 'Статус', 'Счёт Google Doc', 'Счёт PDF', 'Акт Google Doc', 'Акт PDF', 'Telegram', 'Msg счёт', 'Msg акт', 'Отправлено', 'Ошибка', 'Создано', 'Telegram chat_id', 'Telegram topic_id', 'Снимок данных', 'Оплачен', 'Напомнить после', 'Напоминание', 'Msg напоминание', 'Напоминание отправлено', 'Ошибка напоминания', 'Эпоха напоминаний'],
    PAYMENTS: ['Оплачен', 'Клиент', 'Счёт №', 'Период', 'Сумма, BYN', 'Отправлен', 'Напоминание', 'Ключ'],
    SETTINGS: ['Параметр', 'Значение', 'Комментарий'],
    TELEGRAM: ['chat_id', 'Название группы', 'Тип', 'topic_id', 'Последнее обновление', 'Примечание'],
    SYSTEM_LOG: ['Время', 'Уровень', 'Операция', 'Ключ', 'Сообщение'],
  },
  COMPANY_SETTING_CELLS: {
    SELLER_NAME: 'B4',
    SELLER_UNP: 'B5',
    SELLER_ADDRESS: 'B6',
    SELLER_ACCOUNT: 'B7',
    SELLER_BANK: 'B8',
    SELLER_BIC: 'B9',
    DIRECTOR_NAME: 'B10',
  },
  INVOICE_PLACEHOLDERS: [
    '{{SELLER_NAME}}', '{{SELLER_UNP}}', '{{SELLER_ADDRESS}}', '{{SELLER_BANK}}',
    '{{SELLER_ACCOUNT}}', '{{SELLER_BIC}}', '{{NUMBER}}', '{{DOC_DATE}}',
    '{{CONTRACT_NUMBER}}', '{{CONTRACT_DATE}}', '{{PERIOD}}', '{{CLIENT_NAME}}',
    '{{CLIENT_UNP}}', '{{CLIENT_ADDRESS}}', '{{CLIENT_ACCOUNT}}', '{{CLIENT_BANK}}',
    '{{ITEM1_NAME}}', '{{ITEM1_UNIT}}', '{{ITEM1_QTY}}', '{{ITEM1_PRICE}}',
    '{{ITEM1_TOTAL}}', '{{ITEM2_NAME}}', '{{ITEM2_UNIT}}', '{{ITEM2_QTY}}',
    '{{ITEM2_PRICE}}', '{{ITEM2_TOTAL}}', '{{TOTAL}}', '{{TOTAL_WORDS}}',
    '{{DIRECTOR_NAME}}',
  ],
  ACT_PLACEHOLDERS: [
    '{{SELLER_NAME}}', '{{SELLER_UNP}}', '{{SELLER_ADDRESS}}', '{{SELLER_BANK}}',
    '{{SELLER_ACCOUNT}}', '{{SELLER_BIC}}', '{{NUMBER}}', '{{DOC_DATE}}',
    '{{CONTRACT_NUMBER}}', '{{CONTRACT_DATE}}', '{{PERIOD}}', '{{CLIENT_NAME}}',
    '{{CLIENT_UNP}}', '{{CLIENT_ADDRESS}}', '{{CLIENT_ACCOUNT}}', '{{CLIENT_BANK}}',
    '{{ITEM1_NAME}}', '{{ITEM1_UNIT}}', '{{ITEM1_QTY}}', '{{ITEM1_PRICE}}',
    '{{ITEM1_TOTAL}}', '{{ITEM2_NAME}}', '{{ITEM2_UNIT}}', '{{ITEM2_QTY}}',
    '{{ITEM2_PRICE}}', '{{ITEM2_TOTAL}}', '{{TOTAL}}', '{{TOTAL_WORDS}}',
    '{{ITEM_COUNT}}', '{{DIRECTOR_NAME}}', '{{CLIENT_DIRECTOR}}',
  ],
});

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Документы')
    .addItem('Проверить настройку', 'setupProject')
    .addSeparator()
    .addItem('Создать счета и акты', 'createMonthlyDocuments')
    .addItem('Повторить ошибки создания', 'retryGenerationErrors')
    .addItem('Отправить готовые документы', 'sendReadyDocuments')
    .addItem('Повторить ошибки Telegram', 'retryTelegramErrors')
    .addItem('Разрешить повтор НЕОПРЕДЕЛЕННО', 'allowUncertainTelegramRetry')
    .addItem('Подтвердить доставку документов', 'confirmTelegramDocumentDelivery')
    .addSeparator()
    .addItem('Включить напоминания через 2 дня', 'enablePaymentReminders')
    .addItem('Принудительно заменить триггер', 'forceTakeoverPaymentReminders')
    .addItem('Отключить напоминания', 'disablePaymentReminders')
    .addItem('Разрешить повтор напоминания', 'allowPaymentReminderRetry')
    .addItem('Подтвердить доставку напоминания', 'confirmPaymentReminderDelivery')
    .addSeparator()
    .addItem('Обновить список Telegram-групп', 'refreshTelegramChats')
    .addItem('Сохранить токен Telegram', 'saveTelegramToken')
    .addItem('Удалить токен Telegram', 'deleteTelegramToken')
    .addToUi();
}

function onEdit(event) {
  if (!event || !event.range || event.range.getRow() < 2) return;
  const sheet = event.range.getSheet();
  const firstRow = event.range.getRow();
  const rowCount = Math.max(Number(event.range.getNumRows ? event.range.getNumRows() : 1) || 1, 1);
  if (sheet.getName() === BILLING.SHEETS.PAYMENTS) {
    syncPaymentsEdits_(event);
    return;
  }
  try {
    for (let offset = 0; offset < rowCount; offset += 1) {
      const rowNumber = firstRow + offset;
      if (sheet.getName() === BILLING.SHEETS.CLIENTS) formatClientInputRow_(sheet, rowNumber);
      if (sheet.getName() === BILLING.SHEETS.CONTRACTS) {
        formatContractInputRow_(sheet.getParent(), sheet, rowNumber);
      }
      if (sheet.getName() === BILLING.SHEETS.SERVICES) {
        formatServiceInputRow_(sheet.getParent(), sheet, rowNumber);
      }
    }
    if (sheet.getName() === BILLING.SHEETS.DOCUMENTS) {
      const firstColumn = event.range.getColumn();
      const lastColumn = firstColumn + Math.max(Number(event.range.getNumColumns ? event.range.getNumColumns() : 1) || 1, 1) - 1;
      if (firstColumn <= BILLING.REMINDER_COLUMNS.PAID && lastColumn >= BILLING.REMINDER_COLUMNS.PAID) {
        syncPaymentsFromDocumentEdits_(event);
      }
    }
  } catch (ignored) {
    // The edit itself must not be rejected because a cosmetic validation could not be applied.
  }
}

function setupProject() {
  const ui = SpreadsheetApp.getUi();
  let alertTitle = '';
  let alertMessage = '';
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск еще выполняется. Повторите через минуту.');
    return;
  }
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  try {
    ensureSystemLogSheet_(spreadsheet);
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    ensureTelegramHeader_(spreadsheet);
    ensureDocumentSchema_(spreadsheet);
    const settings = readSettings_(spreadsheet);
    try {
      spreadsheet.setSpreadsheetTimeZone(settings.TIMEZONE || BILLING.DEFAULT_TIMEZONE);
    } catch (ignored) {
      // validateProject_ will return a readable timezone error.
    }
    applyOperationalFormatting_(spreadsheet);
    applyWarningProtections_(spreadsheet);
    const report = validateProject_(spreadsheet, {
      checkTemplates: true,
      checkTelegram: true,
      requireTelegramForAll: false,
    });
    logSystem_(spreadsheet, report.errors.length ? 'ERROR' : 'INFO', 'SETUP_CHECK', '', formatValidationReport_(report));
    alertTitle = report.errors.length ? 'Найдены проблемы' : 'Проверка завершена';
    alertMessage = formatValidationReport_(report);
  } catch (error) {
    alertTitle = 'Проверка остановлена';
    alertMessage = cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(alertTitle, alertMessage, ui.ButtonSet.OK);
}

function saveTelegramToken() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    'Токен Telegram-бота',
    'Вставьте токен от BotFather. Он будет сохранен в свойствах скрипта и не попадет в таблицу.',
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) return;

  const token = response.getResponseText().trim();
  if (!token) throw new Error('Токен не указан.');
  const check = telegramJsonWithToken_(token, 'getMe', {}, true);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск еще выполняется. Токен не изменен.');
    return;
  }
  try {
    const properties = PropertiesService.getScriptProperties();
    properties.setProperty(BILLING.TELEGRAM_TOKEN_PROPERTY, token);
    properties.deleteProperty(BILLING.TELEGRAM_OFFSET_PROPERTY);
  } finally {
    lock.releaseLock();
  }
  ui.alert('Бот подключен: @' + (check.result.username || check.result.first_name || 'bot'));
}

function deleteTelegramToken() {
  const ui = SpreadsheetApp.getUi();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск еще выполняется. Токен не удален.');
    return;
  }
  try {
    const properties = PropertiesService.getScriptProperties();
    properties.deleteProperty(BILLING.TELEGRAM_TOKEN_PROPERTY);
    properties.deleteProperty(BILLING.TELEGRAM_OFFSET_PROPERTY);
  } finally {
    lock.releaseLock();
  }
  ui.alert('Токен и сохраненный offset Telegram удалены из свойств скрипта.');
}

function enablePaymentReminders() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.alert(
    'Включить напоминания об оплате',
    'Для новых комплектов будет запланировано одно сообщение через 48 часов после успешной отправки счета и акта. ' +
      'Часовой триггер сработает ориентировочно через 48-49 часов. Старые строки не активируются. ' +
      'Перед оплатой отметьте флажок «Оплачен». Включить?',
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    requireTelegramToken_();
    ensureDocumentSchema_(spreadsheet);
    applyOperationalFormatting_(spreadsheet);
    const properties = PropertiesService.getScriptProperties();
    const state = readReminderTriggerState_();
    const triggers = currentUserReminderTriggers_();
    const activeOwnTrigger = triggers.find(function (trigger) {
      return String(trigger.getUniqueId()) === state.activeTriggerUid;
    });
    const serviceFreshAt = Math.max(state.heartbeat || 0, state.triggerAssignedAt || 0);
    const heartbeatFresh = serviceFreshAt && Date.now() - serviceFreshAt < BILLING.REMINDER_STALE_HEARTBEAT_MS;

    if (state.enabled && state.epoch && state.enabledAt > 0 && activeOwnTrigger) {
      triggers.filter(function (trigger) { return trigger !== activeOwnTrigger; })
        .forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
      properties.setProperties({
        [BILLING.REMINDER_SPREADSHEET_ID_PROPERTY]: spreadsheet.getId(),
      });
      message = 'Напоминания уже включены. Второй триггер не создан.';
    } else if (state.enabled && state.epoch && state.enabledAt > 0 && state.activeTriggerUid && heartbeatFresh) {
      message = 'Напоминания уже обслуживаются триггером другого редактора. Второй триггер не создан.';
    } else {
      triggers.forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
      const trigger = ScriptApp.newTrigger(BILLING.REMINDER_TRIGGER_HANDLER).timeBased().everyHours(1).create();
      const now = Date.now();
      const continuingEpoch = state.enabled && state.epoch;
      const epoch = continuingEpoch ? state.epoch : newReminderEpoch_(now, trigger.getUniqueId());
      const enabledAt = continuingEpoch && state.enabledAt ? state.enabledAt : now;
      properties.setProperties({
        [BILLING.REMINDER_SPREADSHEET_ID_PROPERTY]: spreadsheet.getId(),
        [BILLING.REMINDER_ENABLED_PROPERTY]: 'true',
        [BILLING.REMINDER_EPOCH_PROPERTY]: epoch,
        [BILLING.REMINDER_ENABLED_AT_PROPERTY]: String(enabledAt),
        [BILLING.REMINDER_ACTIVE_TRIGGER_UID_PROPERTY]: String(trigger.getUniqueId()),
        [BILLING.REMINDER_TRIGGER_ASSIGNED_AT_PROPERTY]: String(now),
        [BILLING.REMINDER_HEARTBEAT_PROPERTY]: '',
      });
      logSystem_(
        spreadsheet,
        'INFO',
        continuingEpoch ? 'REMINDER_TRIGGER_TAKEOVER' : 'REMINDERS_ENABLED',
        '',
        continuingEpoch
          ? 'Неактивный триггер заменен; действующая эпоха сохранена.'
          : 'Часовой триггер включен с новой эпохой. Старые строки не активированы.'
      );
      message = continuingEpoch
        ? 'Неактивный триггер безопасно заменен. Уже запланированные напоминания сохранены.'
        : 'Напоминания включены. Они планируются только для комплектов, отправленных после включения.';
    }
  } catch (error) {
    message = 'Не удалось включить напоминания: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function forceTakeoverPaymentReminders() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt(
    'Принудительно заменить триггер',
    'Используйте только если автоматизация действительно не работает. Старый триггер станет неактивным по UID. Введите ЗАМЕНИТЬ для подтверждения.',
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK || response.getResponseText().trim().toUpperCase() !== 'ЗАМЕНИТЬ') return;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    requireTelegramToken_();
    const state = readReminderTriggerState_();
    if (!state.enabled || !state.epoch || !(state.enabledAt > 0)) {
      throw new Error('Напоминания еще не включены. Используйте обычную команду включения.');
    }
    currentUserReminderTriggers_().forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
    const trigger = ScriptApp.newTrigger(BILLING.REMINDER_TRIGGER_HANDLER).timeBased().everyHours(1).create();
    const now = Date.now();
    PropertiesService.getScriptProperties().setProperties({
      [BILLING.REMINDER_SPREADSHEET_ID_PROPERTY]: spreadsheet.getId(),
      [BILLING.REMINDER_ACTIVE_TRIGGER_UID_PROPERTY]: String(trigger.getUniqueId()),
      [BILLING.REMINDER_TRIGGER_ASSIGNED_AT_PROPERTY]: String(now),
      [BILLING.REMINDER_HEARTBEAT_PROPERTY]: '',
    });
    logSystem_(spreadsheet, 'WARN', 'REMINDER_TRIGGER_FORCED_TAKEOVER', '', 'Триггер принудительно заменен пользователем; эпоха сохранена.');
    message = 'Триггер заменен. Эпоха и уже запланированные напоминания сохранены.';
  } catch (error) {
    message = 'Не удалось заменить триггер: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function disablePaymentReminders() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.alert(
    'Отключить напоминания',
    'Часовой триггер текущего пользователя будет удален, а ожидающие напоминания отменены без последующего восстановления. Продолжить?',
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const properties = PropertiesService.getScriptProperties();
    const state = readReminderTriggerState_();
    properties.setProperties({
      [BILLING.REMINDER_ENABLED_PROPERTY]: 'false',
      [BILLING.REMINDER_ACTIVE_TRIGGER_UID_PROPERTY]: '',
      [BILLING.REMINDER_TRIGGER_ASSIGNED_AT_PROPERTY]: '',
      [BILLING.REMINDER_HEARTBEAT_PROPERTY]: String(Date.now()),
    });
    currentUserReminderTriggers_().forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
    let cancelled = 0;
    try { cancelled = cancelPendingPaymentReminders_(spreadsheet, state.epoch); }
    catch (cleanupError) {
      logSystem_(spreadsheet, 'WARN', 'REMINDER_DISABLE_CLEANUP_FAILED', '', cleanError_(cleanupError));
    }
    logSystem_(
      spreadsheet,
      'INFO',
      'REMINDERS_DISABLED',
      '',
      'Глобальный UID деактивирован. Ожидающих строк визуально отменено: ' + cancelled + '.'
    );
    message = 'Напоминания отключены глобально. Ожидающих напоминаний отменено: ' + cancelled +
      '. Триггеры других редакторов, если остались, не смогут отправлять сообщения.';
  } catch (error) {
    message = 'Не удалось полностью отключить напоминания: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function allowPaymentReminderRetry() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const range = spreadsheet.getActiveRange();
  if (!range || range.getSheet().getName() !== BILLING.SHEETS.DOCUMENTS || range.getRow() < 2) {
    ui.alert('Выберите любую ячейку нужной строки на листе «Документы».');
    return;
  }
  const rowNumber = range.getRow();
  const sheet = range.getSheet();
  const before = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
  const status = before[BILLING.REMINDER_COLUMNS.STATUS - 1];
  if (status !== BILLING.REMINDER_STATUS.ERROR && status !== BILLING.REMINDER_STATUS.UNCERTAIN) {
    ui.alert('У выбранной строки напоминание не находится в статусе ОШИБКА или НЕОПРЕДЕЛЕННО.');
    return;
  }
  if (!isPaymentRemindersEnabled_()) {
    ui.alert('Напоминания отключены. Сначала включите их через меню «Документы».');
    return;
  }
  const storedMessageId = before[BILLING.REMINDER_COLUMNS.MESSAGE_ID - 1];
  if (isPersistedMessageId_(storedMessageId)) {
    ui.alert('В строке уже сохранен message_id. Используйте «Подтвердить доставку напоминания», а не повтор.');
    return;
  }
  const confirmedFingerprint = documentRowFingerprint_(before);
  const warning = status === BILLING.REMINDER_STATUS.UNCERTAIN
    ? 'Сначала проверьте сохраненный chat_id/topic_id и убедитесь, что напоминание не появилось в чате. '
    : 'Сначала устраните указанную ошибку Telegram. ';
  const answer = ui.alert(
    'Разрешить повтор напоминания',
    warning + 'Разрешить одну новую попытку для счета №' + before[4] + '?',
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const currentDisplay = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
    const currentValues = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues()[0];
    const currentStatus = currentDisplay[BILLING.REMINDER_COLUMNS.STATUS - 1];
    const state = readReminderTriggerState_();
    if (!state.enabled || !state.epoch) {
      message = 'Напоминания были отключены во время подтверждения. Повтор не разрешен.';
    } else if (documentRowFingerprint_(currentDisplay) !== confirmedFingerprint || currentStatus !== status) {
      message = 'Строка изменилась во время подтверждения. Повтор не разрешен.';
    } else {
      const paid = isTruthy_(sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.PAID).getValue());
      if (paid) {
        sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.DUE_AT, 1, 6).setValues([[
          currentValues[BILLING.REMINDER_COLUMNS.DUE_AT - 1] || '',
          BILLING.REMINDER_STATUS.PAID,
          '', '', '', state.epoch,
        ]]);
        message = 'Повтор не нужен: строка отмечена как оплаченная.';
      } else {
        sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.DUE_AT, 1, 6).setValues([[
          new Date(), BILLING.REMINDER_STATUS.WAITING, '', '', '', state.epoch,
        ]]);
        message = 'Одна новая попытка разрешена. Ее выполнит ближайший часовой запуск.';
      }
      SpreadsheetApp.flush();
      logSystem_(spreadsheet, 'WARN', 'REMINDER_RETRY_ALLOWED', currentDisplay[0], message);
    }
  } catch (error) {
    message = 'Не удалось разрешить повтор: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function confirmPaymentReminderDelivery() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const range = spreadsheet.getActiveRange();
  if (!range || range.getSheet().getName() !== BILLING.SHEETS.DOCUMENTS || range.getRow() < 2) {
    ui.alert('Выберите любую ячейку нужной строки на листе «Документы».');
    return;
  }
  const rowNumber = range.getRow();
  const sheet = range.getSheet();
  const before = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
  const status = before[BILLING.REMINDER_COLUMNS.STATUS - 1];
  if (status !== BILLING.REMINDER_STATUS.UNCERTAIN && status !== BILLING.REMINDER_STATUS.ERROR) {
    ui.alert('Подтверждение доступно только для напоминания со статусом НЕОПРЕДЕЛЕННО или ОШИБКА.');
    return;
  }
  const fingerprint = documentRowFingerprint_(before);
  const answer = ui.alert(
    'Подтвердить доставку напоминания',
    'Откройте сохраненный chat_id/topic_id и убедитесь, что сообщение по счету №' + before[4] +
      ' действительно присутствует. Отметить напоминание доставленным без повторной отправки?',
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const currentDisplay = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
    const currentValues = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues()[0];
    if (documentRowFingerprint_(currentDisplay) !== fingerprint) {
      message = 'Строка изменилась во время подтверждения. Состояние не изменено.';
    } else {
      const storedId = currentDisplay[BILLING.REMINDER_COLUMNS.MESSAGE_ID - 1];
      const messageId = isPersistedMessageId_(storedId) ? storedId : BILLING.MANUAL_DELIVERY_ID;
      const sentAt = currentValues[BILLING.REMINDER_COLUMNS.SENT_AT - 1] || new Date();
      sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.STATUS, 1, 4).setValues([[
        BILLING.REMINDER_STATUS.SENT, messageId, sentAt, '',
      ]]);
      SpreadsheetApp.flush();
      logSystem_(spreadsheet, 'WARN', 'REMINDER_DELIVERY_CONFIRMED', currentDisplay[0], 'Доставка подтверждена вручную.');
      message = 'Напоминание отмечено доставленным. Повторная отправка заблокирована.';
    }
  } catch (error) {
    message = 'Не удалось подтвердить доставку: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function processPaymentReminders(event) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  let spreadsheet = null;
  try {
    const state = readReminderTriggerState_();
    if (!state.enabled || !state.activeTriggerUid || !state.epoch || !(state.enabledAt > 0)) return;
    if (!event || String(event.triggerUid || '') !== state.activeTriggerUid) return;
    spreadsheet = getReminderSpreadsheet_();
    ensureSystemLogSheet_(spreadsheet);
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    ensureDocumentSchema_(spreadsheet);
    const now = new Date();
    const reconciliation = reconcilePaymentReminderStates_(spreadsheet, now, state);
    const result = processPaymentReminderRows_(spreadsheet, now, state.epoch);
    refreshPaymentsSheet_(spreadsheet);
    PropertiesService.getScriptProperties().setProperty(BILLING.REMINDER_HEARTBEAT_PROPERTY, String(Date.now()));
    if (result.sent || result.cancelled || result.failed || result.uncertain || result.deferred ||
        reconciliation.changed || reconciliation.failed) {
      logSystem_(
        spreadsheet,
        result.failed || result.uncertain ? 'WARN' : 'INFO',
        'REMINDER_RUN',
        '',
        'Отправлено: ' + result.sent + '; отменено оплатой: ' + result.cancelled +
          '; отложено: ' + result.deferred + '; ошибки: ' + result.failed +
          '; неопределенно: ' + result.uncertain + '; восстановлено состояний: ' + reconciliation.changed +
          '; ошибок восстановления: ' + reconciliation.failed + '.'
      );
    }
  } catch (error) {
    if (spreadsheet) logSystem_(spreadsheet, 'ERROR', 'REMINDER_RUN_ABORTED', '', cleanError_(error));
    else console.error(cleanError_(error));
  } finally {
    lock.releaseLock();
  }
}

function currentUserReminderTriggers_() {
  return ScriptApp.getProjectTriggers().filter(function (trigger) {
    return trigger.getHandlerFunction() === BILLING.REMINDER_TRIGGER_HANDLER;
  });
}

function readReminderTriggerState_() {
  const properties = PropertiesService.getScriptProperties();
  return {
    enabled: properties.getProperty(BILLING.REMINDER_ENABLED_PROPERTY) === 'true',
    spreadsheetId: String(properties.getProperty(BILLING.REMINDER_SPREADSHEET_ID_PROPERTY) || ''),
    epoch: String(properties.getProperty(BILLING.REMINDER_EPOCH_PROPERTY) || ''),
    enabledAt: Number(properties.getProperty(BILLING.REMINDER_ENABLED_AT_PROPERTY) || 0),
    activeTriggerUid: String(properties.getProperty(BILLING.REMINDER_ACTIVE_TRIGGER_UID_PROPERTY) || ''),
    triggerAssignedAt: Number(properties.getProperty(BILLING.REMINDER_TRIGGER_ASSIGNED_AT_PROPERTY) || 0),
    heartbeat: Number(properties.getProperty(BILLING.REMINDER_HEARTBEAT_PROPERTY) || 0),
  };
}

function newReminderEpoch_(nowMillis, triggerUid) {
  const now = Number(nowMillis) || Date.now();
  return String(now) + '-' + fingerprintText_(String(triggerUid || '') + '|' + String(now));
}

function reconcilePaymentReminderStates_(spreadsheet, now, triggerState) {
  const result = { changed: 0, failed: 0 };
  const state = triggerState || readReminderTriggerState_();
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet || sheet.getLastRow() < 2 || !state.enabled || !state.epoch) return result;
  const columns = BILLING.REMINDER_COLUMNS;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues();

  rows.forEach(function (snapshotRow, index) {
    const key = String(snapshotRow[0] || '').trim();
    if (!key) return;
    try {
      const record = readDocumentRowByKey_(sheet, key, index + 2);
      const rowNumber = record.rowNumber;
      const row = record.values;
      let status = String(row[columns.STATUS - 1] || '');
      let messageId = String(row[columns.MESSAGE_ID - 1] || '');
      let sentAt = row[columns.SENT_AT - 1];
      const rowEpoch = String(row[columns.EPOCH - 1] || '');

      if (status === BILLING.REMINDER_STATUS.SENT) {
        if (isPersistedMessageId_(messageId)) {
          if (!Number.isFinite(dateTimeMillis_(sentAt)) || row[columns.ERROR - 1]) {
            sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
              BILLING.REMINDER_STATUS.SENT,
              messageId,
              Number.isFinite(dateTimeMillis_(sentAt)) ? sentAt : now,
              '',
            ]]);
            result.changed += 1;
          }
        } else {
          sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
            BILLING.REMINDER_STATUS.UNCERTAIN,
            BILLING.REMINDER_INTENT,
            Number.isFinite(dateTimeMillis_(sentAt)) ? sentAt : '',
            'Неполное конечное состояние: доставка требует ручной проверки.',
          ]]);
          result.changed += 1;
        }
        return;
      }

      if (status === BILLING.REMINDER_STATUS.UNCERTAIN && isPersistedMessageId_(messageId)) {
        sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
          BILLING.REMINDER_STATUS.SENT,
          messageId,
          Number.isFinite(dateTimeMillis_(sentAt)) ? sentAt : now,
          '',
        ]]);
        result.changed += 1;
        return;
      }

      if (status === BILLING.REMINDER_STATUS.WAITING && messageId === BILLING.REMINDER_INTENT) {
        sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
          BILLING.REMINDER_STATUS.UNCERTAIN,
          BILLING.REMINDER_INTENT,
          '',
          'Обнаружен незавершенный запрос Telegram. Автоматический повтор заблокирован.',
        ]]);
        result.changed += 1;
        return;
      }

      const documentsSentAtMs = dateTimeMillis_(row[15]);
      const scheduleStateMissing = (!status && (!rowEpoch || rowEpoch === state.epoch)) ||
        (status === BILLING.REMINDER_STATUS.ERROR && !rowEpoch);
      const canRecoverMissingSchedule = row[7] === BILLING.STATUS.READY &&
        row[12] === BILLING.TELEGRAM_STATUS.SENT &&
        isPersistedMessageId_(row[13]) && isPersistedMessageId_(row[14]) &&
        Number.isFinite(documentsSentAtMs) && documentsSentAtMs >= state.enabledAt &&
        scheduleStateMissing;
      if (canRecoverMissingSchedule) {
        schedulePaymentReminder_(spreadsheet, sheet, rowNumber, row[15], state, key);
        result.changed += 1;
        return;
      }

      if ([BILLING.REMINDER_STATUS.WAITING, BILLING.REMINDER_STATUS.ERROR].indexOf(status) !== -1 &&
          rowEpoch !== state.epoch) {
        sheet.getRange(rowNumber, columns.DUE_AT, 1, 5).setValues([[
          '', BILLING.REMINDER_STATUS.NOT_CONFIGURED, '', '',
          'Строка относится к недействующей эпохе напоминаний и не будет отправлена.',
        ]]);
        result.changed += 1;
      }
    } catch (error) {
      result.failed += 1;
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_RECONCILE_ROW_FAILED', key, cleanError_(error));
    }
  });
  if (result.changed) SpreadsheetApp.flush();
  return result;
}

function refreshTelegramChats() {
  const ui = SpreadsheetApp.getUi();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск еще выполняется. Повторите через минуту.');
    return;
  }
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let alertMessage = '';
  try {
    ensureSystemLogSheet_(spreadsheet);
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    ensureTelegramHeader_(spreadsheet);
    const token = requireTelegramToken_();
    const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.TELEGRAM);
    const chats = readExistingTelegramChats_(sheet);
    const properties = PropertiesService.getScriptProperties();
    let offset = Number(properties.getProperty(BILLING.TELEGRAM_OFFSET_PROPERTY) || 0);
    let received = 0;
    let migrations = 0;

    for (let page = 0; page < 10; page += 1) {
      const payload = {
        limit: 100,
        timeout: 0,
        allowed_updates: JSON.stringify([
          'message', 'edited_message', 'channel_post', 'edited_channel_post', 'my_chat_member',
        ]),
      };
      if (offset > 0) payload.offset = offset;
      const result = telegramJsonWithToken_(token, 'getUpdates', payload, true);
      const updates = result.result || [];
      if (!updates.length) break;

      updates.forEach(function (update) {
        received += 1;
        offset = Math.max(offset, Number(update.update_id) + 1);
        const source = update.message || update.edited_message || update.channel_post ||
          update.edited_channel_post || update.my_chat_member;
        if (!source || !source.chat) return;
        const chat = source.chat;

        if (source.migrate_to_chat_id) {
          const oldId = String(chat.id);
          const newId = String(source.migrate_to_chat_id);
          migrations += applyChatMigration_(spreadsheet, oldId, newId);
          removeTelegramChatsById_(chats, oldId);
          upsertTelegramChat_(chats, {
            chatId: newId,
            title: chat.title || newId,
            type: 'supergroup',
            topicId: '',
            note: 'Миграция с ' + oldId,
          });
          return;
        }

        if (source.migrate_from_chat_id) {
          const oldId = String(source.migrate_from_chat_id);
          const newId = String(chat.id);
          migrations += applyChatMigration_(spreadsheet, oldId, newId);
          removeTelegramChatsById_(chats, oldId);
          upsertTelegramChat_(chats, {
            chatId: newId,
            title: chat.title || newId,
            type: chat.type || 'supergroup',
            topicId: '',
            note: 'Миграция с ' + oldId,
          });
        }

        if (chat.type !== 'group' && chat.type !== 'supergroup' && chat.type !== 'channel') return;
        upsertTelegramChat_(chats, {
          chatId: String(chat.id),
          title: chat.title || String(chat.id),
          type: chat.type || '',
          topicId: source.message_thread_id ? String(source.message_thread_id) : '',
          note: '',
        });
      });

      writeTelegramChats_(sheet, chats);
      SpreadsheetApp.flush();
      properties.setProperty(BILLING.TELEGRAM_OFFSET_PROPERTY, String(offset));

      if (updates.length < 100) break;
    }
    logSystem_(spreadsheet, 'INFO', 'TELEGRAM_REFRESH', '', 'Получено updates: ' + received + '. Миграций chat_id: ' + migrations + '.');
    alertMessage = chats.size
      ? 'Групп и тем в списке: ' + chats.size + '. Новых updates: ' + received + '. Обновленных chat_id: ' + migrations + '.'
      : 'Группы не найдены. Добавьте бота, отправьте команду /id и повторите обновление.';
  } catch (error) {
    alertMessage = cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(alertMessage);
}

function createMonthlyDocuments() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  ensureSystemLogSheet_(spreadsheet);
  if (!recoverStaleOperationsWithLock_(spreadsheet)) {
    ui.alert('Другой запуск еще выполняется. Повторите через минуту.');
    return;
  }

  const before = readCreationContext_(spreadsheet);
  if (before.report.errors.length) {
    const message = formatValidationReport_(before.report);
    logSystem_(spreadsheet, 'ERROR', 'CREATE_VALIDATION', '', message);
    ui.alert('Создание остановлено', message, ui.ButtonSet.OK);
    return;
  }
  if (!before.pending.length) {
    ui.alert('Новых комплектов нет. За период ' + before.periodKey + ' все активные клиенты уже есть в журнале.');
    return;
  }

  const confirmedFingerprint = creationContextFingerprint_(before);
  const answer = ui.alert(
    'Подтвердите создание',
    buildCreationPreview_(
      before.pending, before.servicesByClient, before.periodDate, before.documentDate,
      before.autoSend, before.blocked, before.report.warnings
    ),
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }

  let finalMessage = '';
  try {
    // The outbox read/append/delete sequence must share the same ScriptLock as
    // every Telegram state mutation, otherwise a concurrent accepted id can be lost.
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    const current = readCreationContext_(spreadsheet);
    if (current.report.errors.length) {
      finalMessage = 'После подтверждения появились ошибки:\n' + formatValidationReport_(current.report);
    } else if (creationContextFingerprint_(current) !== confirmedFingerprint) {
      finalMessage = 'Данные, период, получатель или журнал изменились во время подтверждения. Ничего не создано. Запустите команду еще раз.';
      logSystem_(spreadsheet, 'WARN', 'CREATE_CONFIRMATION_STALE', '', finalMessage);
    } else {
      let nextNumber = reconcileNextNumber_(current.settings.NEXT_NUMBER, maxDocumentNumber_(current.documentSheet));
      let createdCount = 0;
      let sentCount = 0;
      const errors = [];

      current.pending.forEach(function (client) {
        const items = current.servicesByClient.get(client.id);
        const totalCents = totalItemsCents_(items);
        const key = current.periodKey + '|' + client.id;
        const dataFingerprint = buildDocumentInputFingerprint_(
          current.settings, client, items, current.periodDate, current.documentDate
        );
        const rowNumber = reserveDocumentRow_(
          current.documentSheet, key, current.periodKey, client, nextNumber,
          current.documentDate, totalCents, dataFingerprint
        );
        nextNumber += 1;
        try {
          updateSetting_(spreadsheet, 'NEXT_NUMBER', nextNumber);
        } catch (error) {
          const message = 'Номер зарезервирован, но счетчик не обновлен: ' + cleanError_(error);
          current.documentSheet.getRange(rowNumber, 8).setValue(BILLING.STATUS.ERROR);
          current.documentSheet.getRange(rowNumber, 17).setValue(message);
          logSystem_(spreadsheet, 'ERROR', 'NUMBER_UPDATE_FAILED', key, message);
          errors.push(client.shortName + ': ' + message);
          return;
        }

        const result = processReservedRow_(
          spreadsheet, rowNumber, client, items, current.settings,
          current.periodDate, current.documentDate, current.autoSend, key
        );
        if (result.created) createdCount += 1;
        if (result.sent) sentCount += 1;
        if (result.error) errors.push(client.shortName + ': ' + result.error);
      });

      const lines = [
        'Создано комплектов: ' + createdCount,
        'Ранее существовало: ' + current.blocked,
        'Отправлено в Telegram: ' + sentCount,
      ];
      if (errors.length) lines.push('Ошибки сохранены в журнале:\n' + errors.join('\n'));
      finalMessage = lines.join('\n');
    }
  } catch (error) {
    finalMessage = 'Операция остановлена: ' + cleanError_(error);
    logSystem_(spreadsheet, 'ERROR', 'CREATE_ABORTED', '', finalMessage);
  } finally {
    lock.releaseLock();
  }
  ui.alert(finalMessage);
}

function retryGenerationErrors() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  ensureSystemLogSheet_(spreadsheet);
  if (!recoverStaleOperationsWithLock_(spreadsheet)) {
    ui.alert('Другой запуск еще выполняется. Повторите через минуту.');
    return;
  }

  const before = readRetryContext_(spreadsheet);
  if (before.report.errors.length) {
    ui.alert('Повтор остановлен', formatValidationReport_(before.report), ui.ButtonSet.OK);
    return;
  }
  if (!before.entries.length) {
    ui.alert('Ошибок создания не найдено.');
    return;
  }

  const changed = before.entries.filter(function (entry) { return entry.sourceChanged; });
  const preview = [
    'Будет повторно обработано строк: ' + before.entries.length + '.',
    'Номера сохранятся. Неполные файлы будут перемещены в корзину.',
    changed.length
      ? 'Изменились реквизиты или услуги у строк: ' + changed.length + '. После подтверждения сумма и снимок данных в журнале будут обновлены.'
      : 'Исходные данные не менялись.',
    '',
  ].concat(before.entries.map(function (entry) {
    return '- ' + entry.row[3] + ', №' + entry.row[4] + ': ' +
      (entry.problem || (entry.sourceChanged ? entry.row[6] + ' -> ' + formatMoneyCents_(entry.totalCents) + ' BYN' : 'без изменений'));
  })).join('\n');
  const confirmedFingerprint = retryContextFingerprint_(before);
  const answer = ui.alert('Повторить создание', preview, ui.ButtonSet.YES_NO);
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }

  let finalMessage = '';
  try {
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    const current = readRetryContext_(spreadsheet);
    if (current.report.errors.length) {
      finalMessage = 'После подтверждения появились ошибки:\n' + formatValidationReport_(current.report);
    } else if (retryContextFingerprint_(current) !== confirmedFingerprint) {
      finalMessage = 'Журнал или исходные данные изменились во время подтверждения. Ничего не пересоздано. Запустите команду еще раз.';
    } else {
      let created = 0;
      let failed = 0;
      current.entries.forEach(function (entry) {
        try {
          if (entry.problem) throw new Error(entry.problem);
          const retryRowNumber = findDocumentRowByKey_(current.sheet, entry.row[0], entry.rowNumber);
          trashFilesFromDocumentRow_(entry.row);
          trashExpectedFilesForRow_(
            current.settings, entry.client, entry.periodDate, Number(entry.row[4]), entry.row[1]
          );
          current.sheet.getRange(retryRowNumber, 9, 1, 4).clearContent();
          current.sheet.getRange(retryRowNumber, 7).setValue(entry.totalCents / 100);
          current.sheet.getRange(retryRowNumber, 8).setValue(BILLING.STATUS.CREATING);
          current.sheet.getRange(retryRowNumber, 17).clearContent();
          current.sheet.getRange(retryRowNumber, 18).setValue(new Date());
          current.sheet.getRange(retryRowNumber, 21).setValue(entry.currentFingerprint);
          const result = processReservedRow_(
            spreadsheet, retryRowNumber, entry.client, entry.items, current.settings,
            entry.periodDate, entry.documentDate, false, entry.row[0]
          );
          if (result.created) created += 1;
          else failed += 1;
        } catch (error) {
          failed += 1;
          const message = cleanError_(error);
          try {
            const failedRowNumber = findDocumentRowByKey_(current.sheet, entry.row[0], entry.rowNumber);
            current.sheet.getRange(failedRowNumber, 8).setValue(BILLING.STATUS.ERROR);
            current.sheet.getRange(failedRowNumber, 17).setValue(message);
          } catch (ignored) {}
          logSystem_(spreadsheet, 'ERROR', 'RETRY_ROW_FAILED', entry.row[0], message);
        }
      });
      finalMessage = 'Восстановлено: ' + created + '\nОсталось с ошибкой: ' + failed;
    }
  } catch (error) {
    finalMessage = 'Повтор остановлен: ' + cleanError_(error);
    logSystem_(spreadsheet, 'ERROR', 'RETRY_ABORTED', '', finalMessage);
  } finally {
    lock.releaseLock();
  }
  ui.alert(finalMessage);
}

function sendReadyDocuments() {
  sendDocumentRows_(false);
}

function retryTelegramErrors() {
  sendDocumentRows_(true);
}

function sendDocumentRows_(errorsOnly) {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  ensureSystemLogSheet_(spreadsheet);
  let before;
  try {
    before = readSendContext_(spreadsheet, errorsOnly);
  } catch (error) {
    ui.alert(cleanError_(error));
    return;
  }
  if (!before.candidates.length) {
    ui.alert('Подходящих документов для отправки нет. Строки НЕОПРЕДЕЛЕННО повторяются только после отдельного ручного разрешения.');
    return;
  }

  const previewLines = before.candidates.map(function (entry) {
    return '- ' + entry.row[3] + ', №' + entry.row[4] + ', ' + entry.row[6] + ' BYN, chat_id ' +
      (entry.row[18] || 'не указан') + (entry.row[19] ? ', topic_id ' + entry.row[19] : '');
  });
  const confirmedFingerprint = sendContextFingerprint_(before);
  const answer = ui.alert('Подтвердите отправку', previewLines.join('\n'), ui.ButtonSet.YES_NO);
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }

  let finalMessage = '';
  try {
    tryFlushDeliveryAuditOutbox_(spreadsheet);
    const current = readSendContext_(spreadsheet, errorsOnly);
    if (sendContextFingerprint_(current) !== confirmedFingerprint) {
      finalMessage = 'Статус, файлы, получатель или токен изменились во время подтверждения. Ничего не отправлено. Запустите команду еще раз.';
      logSystem_(spreadsheet, 'WARN', 'TELEGRAM_CONFIRMATION_STALE', '', finalMessage);
    } else {
      let sent = 0;
      let failed = 0;
      current.candidates.forEach(function (entry) {
        try {
          if (!entry.row[18]) {
            const currentRowNumber = findDocumentRowByKey_(current.sheet, entry.row[0], entry.rowNumber);
            const state = current.sheet.getRange(currentRowNumber, 13, 1, 5).getValues()[0];
            state[0] = BILLING.TELEGRAM_STATUS.NOT_CONFIGURED;
            state[4] = 'В строке журнала не сохранен Telegram chat_id.';
            current.sheet.getRange(currentRowNumber, 13, 1, 5).setValues([state]);
            failed += 1;
            return;
          }
          if (sendDocumentRow_(spreadsheet, current.sheet, entry.rowNumber, entry.row[0])) sent += 1;
          else failed += 1;
        } catch (error) {
          failed += 1;
          logSystem_(spreadsheet, 'ERROR', 'TELEGRAM_ROW_ABORTED', entry.row[0], cleanError_(error));
        }
      });
      refreshPaymentsSheet_(spreadsheet);
      finalMessage = 'Отправлено: ' + sent + '\nС ошибками: ' + failed;
    }
  } catch (error) {
    finalMessage = 'Отправка остановлена: ' + cleanError_(error);
    logSystem_(spreadsheet, 'ERROR', 'TELEGRAM_BATCH_ABORTED', '', finalMessage);
  } finally {
    lock.releaseLock();
  }
  ui.alert(finalMessage);
}

function allowUncertainTelegramRetry() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const range = spreadsheet.getActiveRange();
  if (!range || range.getSheet().getName() !== BILLING.SHEETS.DOCUMENTS || range.getRow() < 2) {
    ui.alert('Выберите любую ячейку нужной строки на листе «Документы».');
    return;
  }
  const rowNumber = range.getRow();
  const sheet = range.getSheet();
  const before = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
  if (before[12] !== BILLING.TELEGRAM_STATUS.UNCERTAIN) {
    ui.alert('У выбранной строки статус Telegram не равен НЕОПРЕДЕЛЕННО.');
    return;
  }
  const confirmedFingerprint = documentRowFingerprint_(before);
  const answer = ui.alert(
    'Разрешить повтор после ручной проверки',
    'Сначала откройте chat_id ' + (before[18] || 'не указан') +
      (before[19] ? ', topic_id ' + before[19] : '') +
      ' и убедитесь, что файл с номером ' + before[4] + ' действительно не появился. Разрешить новый повтор для выбранной строки?',
    ui.ButtonSet.YES_NO
  );
  if (answer !== ui.Button.YES) return;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const current = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
    if (documentRowFingerprint_(current) !== confirmedFingerprint || current[12] !== BILLING.TELEGRAM_STATUS.UNCERTAIN) {
      message = 'Строка изменилась во время подтверждения. Повтор не разрешен.';
    } else {
      if (current[13] === BILLING.SEND_INTENT) sheet.getRange(rowNumber, 14).clearContent();
      if (current[14] === BILLING.SEND_INTENT) sheet.getRange(rowNumber, 15).clearContent();
      const hasDeliveredPart = isPersistedMessageId_(current[13]) || isPersistedMessageId_(current[14]);
      sheet.getRange(rowNumber, 13).setValue(
        hasDeliveredPart ? BILLING.TELEGRAM_STATUS.PARTIAL : BILLING.TELEGRAM_STATUS.ERROR
      );
      sheet.getRange(rowNumber, 17).setValue('Ручная проверка выполнена. Повтор разрешен пользователем.');
      logSystem_(spreadsheet, 'WARN', 'TELEGRAM_RETRY_ALLOWED', current[0], 'Повтор разрешен после ручной проверки чата.');
      message = 'Повтор разрешен. Теперь используйте «Повторить ошибки Telegram».';
    }
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function confirmTelegramDocumentDelivery() {
  const ui = SpreadsheetApp.getUi();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const range = spreadsheet.getActiveRange();
  if (!range || range.getSheet().getName() !== BILLING.SHEETS.DOCUMENTS || range.getRow() < 2) {
    ui.alert('Выберите любую ячейку нужной строки на листе «Документы».');
    return;
  }
  const rowNumber = range.getRow();
  const sheet = range.getSheet();
  const before = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
  if ([BILLING.TELEGRAM_STATUS.UNCERTAIN, BILLING.TELEGRAM_STATUS.PARTIAL, BILLING.TELEGRAM_STATUS.ERROR]
      .indexOf(before[12]) === -1) {
    ui.alert('Подтверждение доступно только для Telegram-статуса НЕОПРЕДЕЛЕННО, ЧАСТИЧНО или ОШИБКА.');
    return;
  }
  const response = ui.prompt(
    'Подтвердить доставку документов',
    'Сначала проверьте сохраненный chat_id/topic_id. Введите СЧЕТ, АКТ или ОБА — только для файлов, которые действительно есть в чате.',
    ui.ButtonSet.OK_CANCEL
  );
  if (response.getSelectedButton() !== ui.Button.OK) return;
  const mode = response.getResponseText().trim().toUpperCase().replace('Ё', 'Е');
  if (['СЧЕТ', 'АКТ', 'ОБА'].indexOf(mode) === -1) {
    ui.alert('Введите ровно одно значение: СЧЕТ, АКТ или ОБА.');
    return;
  }
  const fingerprint = documentRowFingerprint_(before);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    ui.alert('Другой запуск начался во время подтверждения. Повторите операцию.');
    return;
  }
  let message = '';
  try {
    const currentDisplay = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
    const currentValues = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues()[0];
    if (documentRowFingerprint_(currentDisplay) !== fingerprint) {
      message = 'Строка изменилась во время подтверждения. Состояние не изменено.';
    } else {
      let invoiceId = currentDisplay[13];
      let actId = currentDisplay[14];
      if (mode === 'СЧЕТ' || mode === 'ОБА') invoiceId = isPersistedMessageId_(invoiceId) ? invoiceId : BILLING.MANUAL_DELIVERY_ID;
      if (mode === 'АКТ' || mode === 'ОБА') actId = isPersistedMessageId_(actId) ? actId : BILLING.MANUAL_DELIVERY_ID;
      const complete = isPersistedMessageId_(invoiceId) && isPersistedMessageId_(actId);
      const uncertain = invoiceId === BILLING.SEND_INTENT || actId === BILLING.SEND_INTENT;
      const sentAt = complete ? (currentValues[15] || new Date()) : '';
      const status = complete
        ? BILLING.TELEGRAM_STATUS.SENT
        : (uncertain ? BILLING.TELEGRAM_STATUS.UNCERTAIN : BILLING.TELEGRAM_STATUS.PARTIAL);
      const errorMessage = complete
        ? ''
        : 'Доставка части комплекта подтверждена вручную. Для оставшегося файла разрешите повтор после проверки чата.';
      sheet.getRange(rowNumber, 13, 1, 5).setValues([[
        status, invoiceId, actId, sentAt, errorMessage,
      ]]);
      SpreadsheetApp.flush();
      if (complete) {
        try { schedulePaymentReminder_(spreadsheet, sheet, rowNumber, sentAt, null, currentDisplay[0]); }
        catch (reminderError) {
          try {
            const currentRowNumber = findDocumentRowByKey_(sheet, currentDisplay[0], rowNumber);
            const triggerState = readReminderTriggerState_();
            const dueAt = sheet.getRange(currentRowNumber, BILLING.REMINDER_COLUMNS.DUE_AT).getValue();
            sheet.getRange(currentRowNumber, BILLING.REMINDER_COLUMNS.DUE_AT, 1, 6).setValues([[
              dueAt || '', BILLING.REMINDER_STATUS.ERROR, '', '', cleanError_(reminderError),
              triggerState.enabled ? triggerState.epoch : '',
            ]]);
            SpreadsheetApp.flush();
          } catch (ignored) {}
          logSystem_(spreadsheet, 'ERROR', 'REMINDER_SCHEDULE_FAILED', currentDisplay[0], cleanError_(reminderError));
        }
      }
      logSystem_(spreadsheet, 'WARN', 'TELEGRAM_DELIVERY_CONFIRMED', currentDisplay[0], 'Режим: ' + mode + '; итоговый статус: ' + status + '.');
      message = complete
        ? 'Доставка обоих файлов подтверждена. Комплект отмечен отправленным.'
        : 'Доставка выбранной части подтверждена. Оставшийся файл не будет подтвержден автоматически.';
    }
  } catch (error) {
    message = 'Не удалось подтвердить доставку: ' + cleanError_(error);
  } finally {
    lock.releaseLock();
  }
  ui.alert(message);
}

function recoverStaleOperationsWithLock_(spreadsheet) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return false;
  try {
    recoverStaleOperations_(spreadsheet);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function readCreationContext_(spreadsheet) {
  const settings = readSettings_(spreadsheet);
  const panel = spreadsheet.getSheetByName(BILLING.SHEETS.PANEL);
  const autoSend = panel ? isTruthy_(panel.getRange('B6').getValue()) : false;
  const report = validateProject_(spreadsheet, {
    checkTemplates: true,
    checkTelegram: autoSend,
    requireTelegramForAll: autoSend,
  });
  if (report.errors.length) {
    return {
      settings: settings,
      periodDate: null,
      documentDate: null,
      autoSend: autoSend,
      report: report,
      periodKey: '',
      clients: [],
      servicesByClient: new Map(),
      documentSheet: spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS),
      pending: [],
      blocked: 0,
      tokenFingerprint: '',
    };
  }
  const periodDate = parseDate_(panel.getRange('B4').getValue() || panel.getRange('B4').getDisplayValue());
  const documentDate = parseDate_(panel.getRange('B5').getValue() || panel.getRange('B5').getDisplayValue());
  const timezone = settings.TIMEZONE || BILLING.DEFAULT_TIMEZONE;
  const periodKey = Utilities.formatDate(periodDate, timezone, 'yyyy-MM');
  const clients = readClients_(spreadsheet).filter(function (client) { return client.active; });
  const servicesByClient = readServices_(spreadsheet);
  const documentSheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  const existing = readDocumentRecords_(documentSheet);
  const pending = clients.filter(function (client) { return !existing.has(periodKey + '|' + client.id); });
  return {
    settings: settings,
    periodDate: periodDate,
    documentDate: documentDate,
    autoSend: autoSend,
    report: report,
    periodKey: periodKey,
    clients: clients,
    servicesByClient: servicesByClient,
    documentSheet: documentSheet,
    pending: pending,
    blocked: clients.length - pending.length,
    tokenFingerprint: autoSend ? fingerprintText_(requireTelegramToken_()) : '',
  };
}

function creationContextFingerprint_(context) {
  return fingerprintObject_({
    period: context.periodKey,
    documentDate: formatDocDate_(context.documentDate),
    autoSend: context.autoSend,
    token: context.tokenFingerprint,
    pending: context.pending.map(function (client) {
      return {
        key: context.periodKey + '|' + client.id,
        data: buildDocumentInputFingerprint_(
          context.settings, client, context.servicesByClient.get(client.id),
          context.periodDate, context.documentDate
        ),
        chatId: client.chatId,
        topicId: client.topicId,
      };
    }),
  });
}

function readRetryContext_(spreadsheet) {
  const report = validateProject_(spreadsheet, {
    checkTemplates: true,
    checkTelegram: false,
    requireTelegramForAll: false,
    // Historical retries validate contract coverage against each journal row
    // below, not against the unrelated current month selected on the Panel.
    skipPanelDates: true,
  });
  const settings = readSettings_(spreadsheet);
  const clients = readClients_(spreadsheet);
  const clientsById = new Map(clients.map(function (client) { return [client.id, client]; }));
  const servicesByClient = readServices_(spreadsheet);
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  const rows = sheet && sheet.getLastRow() >= 2
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()
    : [];
  const entries = rows.map(function (row, index) {
    return { row: row, rowNumber: index + 2 };
  }).filter(function (entry) {
    return entry.row[7] === BILLING.STATUS.ERROR;
  }).map(function (entry) {
    try {
      const client = clientsById.get(entry.row[2]);
      const items = client ? servicesByClient.get(client.id) : null;
      if (!client || !items || !items.length) throw new Error('Клиент или услуги больше не найдены.');
      const periodDate = periodDateFromKey_(entry.row[1]);
      const documentDate = parseDate_(entry.row[5]);
      const contractProblem = primaryContractCoverageProblem_(client, documentDate);
      if (contractProblem) throw new Error(contractProblem);
      const currentFingerprint = buildDocumentInputFingerprint_(settings, client, items, periodDate, documentDate);
      return Object.assign(entry, {
        client: client,
        items: items,
        periodDate: periodDate,
        documentDate: documentDate,
        totalCents: totalItemsCents_(items),
        currentFingerprint: currentFingerprint,
        sourceChanged: entry.row[20] !== currentFingerprint,
        problem: '',
      });
    } catch (error) {
      return Object.assign(entry, {
        client: null,
        items: null,
        periodDate: null,
        documentDate: null,
        totalCents: 0,
        currentFingerprint: '',
        sourceChanged: true,
        problem: cleanError_(error),
      });
    }
  });
  return { report: report, settings: settings, sheet: sheet, entries: entries };
}

function retryContextFingerprint_(context) {
  return fingerprintObject_(context.entries.map(function (entry) {
    return {
      key: entry.row[0],
      status: entry.row[7],
      number: entry.row[4],
      storedFingerprint: entry.row[20],
      currentFingerprint: entry.currentFingerprint,
      problem: entry.problem,
    };
  }));
}

function readSendContext_(spreadsheet, errorsOnly) {
  const tokenFingerprint = fingerprintText_(requireTelegramToken_());
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  const rows = sheet && sheet.getLastRow() >= 2
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()
    : [];
  const candidates = rows.map(function (row, index) {
    return { row: row, rowNumber: index + 2 };
  }).filter(function (entry) {
    return shouldSendDocumentRow_(entry.row, errorsOnly);
  });
  return { sheet: sheet, candidates: candidates, tokenFingerprint: tokenFingerprint };
}

function sendContextFingerprint_(context) {
  return fingerprintObject_({
    token: context.tokenFingerprint,
    rows: context.candidates.map(function (entry) { return documentRowFingerprint_(entry.row); }),
  });
}

function processReservedRow_(spreadsheet, rowNumber, client, items, settings, periodDate, documentDate, autoSend, reservedKey) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  const timezone = settings.TIMEZONE || BILLING.DEFAULT_TIMEZONE;
  const expectedKey = String(reservedKey || Utilities.formatDate(periodDate, timezone, 'yyyy-MM') + '|' + client.id);
  rowNumber = findDocumentRowByKey_(sheet, expectedKey, rowNumber);
  const row = sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0];
  const key = row[0];
  const number = Number(row[4]);
  const periodKey = row[1];
  const periodLabel = periodLabel_(periodDate);
  const totalCents = totalItemsCents_(items);
  const currentFingerprint = buildDocumentInputFingerprint_(settings, client, items, periodDate, documentDate);
  const replacements = buildReplacements_(
    settings, client, items, number, documentDate, periodLabel, totalCents
  );
  const createdFileIds = [];

  try {
    if (row[20] !== currentFingerprint) {
      throw new Error('Исходные данные изменились после резервирования строки. Создание остановлено.');
    }
    const rootFolder = DriveApp.getFolderById(settings.OUTPUT_FOLDER_ID);
    const clientFolder = getPeriodClientFolder_(rootFolder, periodDate, client.shortName);
    const suffix = number + ' - ' + client.shortName + ' - ' + periodKey;
    const invoice = generateDocument_(
      settings.INVOICE_TEMPLATE_ID,
      clientFolder,
      'Счет №' + suffix,
      replacements,
      items.length,
      createdFileIds
    );
    rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
    if (sheet.getRange(rowNumber, 21).getDisplayValue() !== currentFingerprint) {
      throw new Error('Снимок строки изменился во время создания счета.');
    }
    sheet.getRange(rowNumber, 9, 1, 2).setValues([[invoice.docUrl, invoice.pdfUrl]]);
    SpreadsheetApp.flush();

    const act = generateDocument_(
      settings.ACT_TEMPLATE_ID,
      clientFolder,
      'Акт №' + suffix,
      replacements,
      items.length,
      createdFileIds
    );
    rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
    if (sheet.getRange(rowNumber, 21).getDisplayValue() !== currentFingerprint) {
      throw new Error('Снимок строки изменился во время создания акта.');
    }
    sheet.getRange(rowNumber, 11, 1, 2).setValues([[act.docUrl, act.pdfUrl]]);
    sheet.getRange(rowNumber, 8).setValue(BILLING.STATUS.READY);
    sheet.getRange(rowNumber, 17).clearContent();
    SpreadsheetApp.flush();
    logSystem_(spreadsheet, 'INFO', 'CREATE_COMPLETE', key, 'Комплект №' + number + ' создан.');
  } catch (error) {
    trashFiles_(createdFileIds);
    try {
      rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
      sheet.getRange(rowNumber, 9, 1, 4).clearContent();
      sheet.getRange(rowNumber, 8).setValue(BILLING.STATUS.ERROR);
      sheet.getRange(rowNumber, 17).setValue(cleanError_(error));
    } catch (rowError) {
      logSystem_(spreadsheet, 'ERROR', 'CREATE_STATE_ROW_LOST', key, cleanError_(rowError));
    }
    logSystem_(spreadsheet, 'ERROR', 'CREATE_FAILED', key, cleanError_(error));
    return { created: false, sent: false, error: cleanError_(error) };
  }

  let sent = false;
  if (autoSend && row[18]) {
    try {
      sent = sendDocumentRow_(spreadsheet, sheet, rowNumber, key);
    } catch (error) {
      const message = cleanError_(error);
      try {
        rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
        const state = sheet.getRange(rowNumber, 13, 1, 5).getValues()[0];
        state[0] = telegramFailureStatus_(true, state[1], state[2]);
        state[4] = message;
        sheet.getRange(rowNumber, 13, 1, 5).setValues([state]);
        SpreadsheetApp.flush();
      } catch (ignored) {}
      logSystem_(spreadsheet, 'ERROR', 'TELEGRAM_AUTOSEND_ABORTED', key, message);
    }
  }
  try { refreshPaymentsSheet_(spreadsheet); } catch (paymentsError) {
    logSystem_(spreadsheet, 'WARN', 'PAYMENTS_REFRESH_FAILED', key, cleanError_(paymentsError));
  }
  return { created: true, sent: sent, error: '' };
}

function reserveDocumentRow_(sheet, key, periodKey, client, number, documentDate, totalCents, dataFingerprint) {
  sheet.appendRow([
    key,
    periodKey,
    client.id,
    client.shortName,
    number,
    documentDate,
    totalCents / 100,
    BILLING.STATUS.CREATING,
    '', '', '', '',
    client.chatId ? BILLING.TELEGRAM_STATUS.WAITING : BILLING.TELEGRAM_STATUS.NOT_CONFIGURED,
    '', '', '', '', new Date(),
    String(client.chatId || ''), String(client.topicId || ''), dataFingerprint,
    false, '', '', '', '', '', '',
  ]);
  const rowNumber = sheet.getLastRow();
  formatDocumentRow_(sheet, rowNumber);
  SpreadsheetApp.flush();
  return rowNumber;
}

function recoverStaleOperations_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet || sheet.getLastRow() < 2) return;
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues();
  const cutoff = Date.now() - BILLING.STALE_OPERATION_MINUTES * 60 * 1000;
  values.forEach(function (row, index) {
    if (row[7] !== BILLING.STATUS.CREATING) return;
    const createdAt = row[17] instanceof Date ? row[17].getTime() : 0;
    if (createdAt && createdAt >= cutoff) return;
    const rowNumber = index + 2;
    sheet.getRange(rowNumber, 8).setValue(BILLING.STATUS.ERROR);
    sheet.getRange(rowNumber, 17).setValue('Предыдущий запуск был прерван. Используйте «Повторить ошибки создания».');
    logSystem_(spreadsheet, 'WARN', 'RECOVER_STALE', String(row[0] || ''), 'Операция переведена из СОЗДАЕТСЯ в ОШИБКА.');
  });
}

function sendDocumentRow_(spreadsheet, sheet, rowNumber, expectedKey) {
  let key = String(expectedKey || '').trim();
  if (!key) key = String(sheet.getRange(rowNumber, 1).getDisplayValue() || '').trim();
  let record = readDocumentRowByKey_(sheet, key, rowNumber);
  const row = record.display;
  const identity = documentDeliveryIdentity_(row);
  rowNumber = record.rowNumber;
  try {
    if (row[7] !== BILLING.STATUS.READY) throw new Error('Комплект еще не готов к отправке.');
    if (!row[18]) throw new Error('В журнале не сохранен Telegram chat_id.');
    if (!row[9] || !row[11]) throw new Error('В журнале нет ссылок на оба PDF.');

    let invoiceMessageId = row[13];
    let actMessageId = row[14];
    if (invoiceMessageId === BILLING.SEND_INTENT || actMessageId === BILLING.SEND_INTENT) {
      throw telegramError_(
        'Предыдущая отправка была прервана после фиксации намерения. Проверьте чат и используйте «Разрешить повтор НЕОПРЕДЕЛЕННО».',
        true
      );
    }
    const number = row[4];
    const period = row[1];
    const amount = row[6];
    const recipient = { chatId: row[18], topicId: row[19], shortName: row[3] };

    if (!invoiceMessageId) {
      const invoiceFile = DriveApp.getFileById(extractDriveId_(row[9]));
      const invoiceResult = sendTelegramPartWithIntent_(
        spreadsheet, sheet, rowNumber, key, identity, 14, recipient, invoiceFile,
        'Счет №' + number + ' за ' + periodLabelFromKey_(period) + ' - ' + row[3] + ' - ' + amount + ' BYN'
      );
      invoiceMessageId = invoiceResult.messageId;
      rowNumber = invoiceResult.rowNumber;
      record = readDocumentRowByKey_(sheet, key, rowNumber);
      assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
      rowNumber = record.rowNumber;
      const partState = sheet.getRange(rowNumber, 13, 1, 5).getValues()[0];
      partState[0] = BILLING.TELEGRAM_STATUS.PARTIAL;
      partState[4] = '';
      sheet.getRange(rowNumber, 13, 1, 5).setValues([partState]);
      SpreadsheetApp.flush();
    }

    if (!actMessageId) {
      const actFile = DriveApp.getFileById(extractDriveId_(row[11]));
      const actResult = sendTelegramPartWithIntent_(
        spreadsheet, sheet, rowNumber, key, identity, 15, recipient, actFile,
        'Акт №' + number + ' за ' + periodLabelFromKey_(period) + ' - ' + row[3] + ' - ' + amount + ' BYN'
      );
      actMessageId = actResult.messageId;
      rowNumber = actResult.rowNumber;
    }

    record = readDocumentRowByKey_(sheet, key, rowNumber);
    assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
    rowNumber = record.rowNumber;
    const sentAt = new Date();
    sheet.getRange(rowNumber, 13, 1, 5).setValues([[
      BILLING.TELEGRAM_STATUS.SENT,
      String(invoiceMessageId),
      String(actMessageId),
      sentAt,
      '',
    ]]);
    SpreadsheetApp.flush();
    logSystem_(spreadsheet, 'INFO', 'TELEGRAM_SENT', key, 'Счет и акт отправлены.');
    try {
      schedulePaymentReminder_(spreadsheet, sheet, rowNumber, sentAt, null, key);
    } catch (reminderError) {
      try {
        rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
        const triggerState = readReminderTriggerState_();
        const dueAt = sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.DUE_AT).getValue();
        sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.DUE_AT, 1, 6).setValues([[
          dueAt || '',
          BILLING.REMINDER_STATUS.ERROR,
          '',
          '',
          cleanError_(reminderError),
          triggerState.enabled ? triggerState.epoch : '',
        ]]);
        SpreadsheetApp.flush();
      } catch (ignored) {}
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_SCHEDULE_FAILED', key, cleanError_(reminderError));
    }
    return true;
  } catch (error) {
    let current;
    try {
      current = readDocumentRowByKey_(sheet, key, rowNumber);
      assertDeliveryIdentity_(documentDeliveryIdentity_(current.display), identity, 'Строка комплекта');
      rowNumber = current.rowNumber;
    } catch (rowError) {
      logSystem_(spreadsheet, 'ERROR', 'TELEGRAM_STATE_ROW_LOST', key, cleanError_(error) + ' ' + cleanError_(rowError));
      return false;
    }
    if (error && error.telegramMigrateToChatId) {
      const migratedId = String(error.telegramMigrateToChatId);
      applyChatMigration_(spreadsheet, row[18], migratedId);
      sheet.getRange(rowNumber, 19).setValue(migratedId);
      logSystem_(spreadsheet, 'WARN', 'TELEGRAM_CHAT_MIGRATED', key, 'chat_id обновлен на ' + migratedId + '. Повторите отправку после проверки.');
    }
    const message = cleanError_(error);
    const currentState = sheet.getRange(rowNumber, 13, 1, 5).getValues()[0];
    const currentIds = [currentState[1], currentState[2]];
    const status = telegramFailureStatus_(Boolean(error && error.telegramUncertain), currentIds[0], currentIds[1]);
    currentState[0] = status;
    currentState[4] = message;
    sheet.getRange(rowNumber, 13, 1, 5).setValues([currentState]);
    SpreadsheetApp.flush();
    logSystem_(spreadsheet, 'ERROR', 'TELEGRAM_FAILED', key, message);
    return false;
  }
}

function sendTelegramPartWithIntent_(spreadsheet, sheet, rowNumber, key, identity, messageColumn, recipient, file, caption) {
  let record = readDocumentRowByKey_(sheet, key, rowNumber);
  assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
  rowNumber = record.rowNumber;
  if (String(record.display[18] || '') !== String(recipient.chatId || '') ||
      String(record.display[19] || '') !== String(recipient.topicId || '')) {
    throw new Error('Получатель Telegram изменился до начала отправки.');
  }
  const state = sheet.getRange(rowNumber, 13, 1, 5).getValues()[0];
  state[0] = BILLING.TELEGRAM_STATUS.UNCERTAIN;
  state[messageColumn - 13] = BILLING.SEND_INTENT;
  state[4] = 'Отправка начата. До сохранения message_id автоматический повтор заблокирован.';
  sheet.getRange(rowNumber, 13, 1, 5).setValues([state]);
  SpreadsheetApp.flush();

  let messageId;
  try {
    record = readDocumentRowByKey_(sheet, key, rowNumber);
    assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
    rowNumber = record.rowNumber;
    if (record.display[messageColumn - 1] !== BILLING.SEND_INTENT ||
        String(record.display[18] || '') !== String(recipient.chatId || '') ||
        String(record.display[19] || '') !== String(recipient.topicId || '')) {
      throw new Error('Маркер отправки или получатель изменился до запроса Telegram.');
    }
    messageId = sendTelegramDocument_(recipient, file, caption);
  } catch (error) {
    if (error && error.telegramUncertain) throw error;
    try {
      record = readDocumentRowByKey_(sheet, key, rowNumber);
      assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
      rowNumber = record.rowNumber;
      if (record.display[messageColumn - 1] !== BILLING.SEND_INTENT) {
        throw new Error('Маркер отправки изменился; автоматическая очистка заблокирована.');
      }
      sheet.getRange(rowNumber, messageColumn).clearContent();
      SpreadsheetApp.flush();
    } catch (storageError) {
      throw telegramError_('Не удалось безопасно отменить состояние отправки. Проверьте чат вручную.', true);
    }
    throw error;
  }

  try {
    record = readDocumentRowByKey_(sheet, key, rowNumber);
    assertDeliveryIdentity_(documentDeliveryIdentity_(record.display), identity, 'Строка комплекта');
    rowNumber = record.rowNumber;
    if (record.display[messageColumn - 1] !== BILLING.SEND_INTENT ||
        String(record.display[18] || '') !== String(recipient.chatId || '') ||
        String(record.display[19] || '') !== String(recipient.topicId || '')) {
      throw new Error('Маркер отправки или получатель изменился после ответа Telegram.');
    }
    sheet.getRange(rowNumber, messageColumn).setValue(String(messageId));
    SpreadsheetApp.flush();
  } catch (error) {
    logAcceptedDeliveryWithoutRow_(
      spreadsheet, 'TELEGRAM_DOCUMENT_ACCEPTED_STATE_LOST', key, recipient, messageId, cleanError_(error)
    );
    throw telegramError_('Telegram принял файл, но message_id не удалось сохранить. Проверьте чат вручную.', true);
  }
  return { messageId: String(messageId), rowNumber: rowNumber };
}

function sendTelegramDocument_(client, file, caption) {
  const token = requireTelegramToken_();
  const payload = {
    chat_id: String(client.chatId),
    document: file.getBlob().setName(file.getName()),
    caption: caption,
  };
  if (client.topicId) payload.message_thread_id = String(client.topicId);

  const response = fetchTelegram_(token, 'sendDocument', payload, {
    safeServerRetry: false,
    transportFailureIsUncertain: true,
  });
  if (!response.result || response.result.message_id == null) {
    throw telegramError_('Telegram принял файл, но не вернул message_id. Проверьте чат вручную.', true);
  }
  return response.result.message_id;
}

function schedulePaymentReminder_(spreadsheet, sheet, rowNumber, sentAt, triggerState, expectedKey) {
  const columns = BILLING.REMINDER_COLUMNS;
  const key = String(expectedKey || sheet.getRange(rowNumber, 1).getDisplayValue() || '').trim();
  rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
  const paid = isTruthy_(sheet.getRange(rowNumber, columns.PAID).getValue());
  const recipientChatId = sheet.getRange(rowNumber, 19).getDisplayValue().trim();
  const state = triggerState || readReminderTriggerState_();
  const sentAtMs = dateTimeMillis_(sentAt);
  const enabled = state.enabled && state.epoch && state.enabledAt > 0 &&
    Number.isFinite(sentAtMs) && sentAtMs >= state.enabledAt;
  const dueAt = enabled && recipientChatId ? reminderDueAt_(sentAt) : '';
  const status = paid
    ? BILLING.REMINDER_STATUS.PAID
    : (enabled && recipientChatId ? BILLING.REMINDER_STATUS.WAITING : BILLING.REMINDER_STATUS.NOT_CONFIGURED);
  sheet.getRange(rowNumber, columns.DUE_AT, 1, 6).setValues([[
    dueAt,
    status,
    '',
    '',
    '',
    enabled ? state.epoch : '',
  ]]);
  SpreadsheetApp.flush();

  if (status === BILLING.REMINDER_STATUS.WAITING) {
    const timezone = readSettings_(spreadsheet).TIMEZONE || BILLING.DEFAULT_TIMEZONE;
    logSystem_(
      spreadsheet,
      'INFO',
      'REMINDER_SCHEDULED',
      key,
      'Одно напоминание запланировано не раньше ' + Utilities.formatDate(dueAt, timezone, 'dd.MM.yyyy HH:mm') + '.'
    );
  } else if (status === BILLING.REMINDER_STATUS.PAID) {
    logSystem_(spreadsheet, 'INFO', 'REMINDER_CANCELLED_PAID', key, 'Напоминание не запланировано: счет отмечен оплаченным.');
  }
}

function processPaymentReminderRows_(spreadsheet, now, activeEpoch) {
  const result = { sent: 0, cancelled: 0, deferred: 0, failed: 0, uncertain: 0 };
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet || sheet.getLastRow() < 2) return result;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues();
  rows.forEach(function (snapshotRow, index) {
    const key = String(snapshotRow[0] || '').trim();
    if (!key) return;
    try {
      const record = readDocumentRowByKey_(sheet, key, index + 2);
      const row = record.values;
      const rowNumber = record.rowNumber;
      const status = String(row[BILLING.REMINDER_COLUMNS.STATUS - 1] || '');
      const rowEpoch = String(row[BILLING.REMINDER_COLUMNS.EPOCH - 1] || '');
      if (!activeEpoch || rowEpoch !== activeEpoch) return;
      if (status !== BILLING.REMINDER_STATUS.WAITING && status !== BILLING.REMINDER_STATUS.ERROR) return;

      if (isTruthy_(row[BILLING.REMINDER_COLUMNS.PAID - 1])) {
        markPaymentReminderPaid_(spreadsheet, sheet, rowNumber, row[0]);
        result.cancelled += 1;
        return;
      }
      if (status !== BILLING.REMINDER_STATUS.WAITING) return;

      const dueAtMs = dateTimeMillis_(row[BILLING.REMINDER_COLUMNS.DUE_AT - 1]);
      if (!Number.isFinite(dueAtMs)) {
        markPaymentReminderError_(spreadsheet, sheet, rowNumber, row[0], 'Не заполнено корректное время напоминания.');
        result.failed += 1;
        return;
      }
      if (dueAtMs > now.getTime()) return;
      const problem = paymentReminderEligibilityProblem_(row);
      if (problem) {
        const reminderStatus = row[18] ? BILLING.REMINDER_STATUS.ERROR : BILLING.REMINDER_STATUS.NOT_CONFIGURED;
        markPaymentReminderError_(spreadsheet, sheet, rowNumber, row[0], problem, reminderStatus);
        result.failed += 1;
        return;
      }

      const outcome = sendPaymentReminderRow_(spreadsheet, sheet, rowNumber, now, activeEpoch, key);
      if (outcome === 'sent') result.sent += 1;
      else if (outcome === 'paid') result.cancelled += 1;
      else if (outcome === 'deferred') result.deferred += 1;
      else if (outcome === 'uncertain') result.uncertain += 1;
      else if (outcome === 'error') result.failed += 1;
    } catch (error) {
      result.uncertain += Boolean(error && error.telegramUncertain) ? 1 : 0;
      result.failed += Boolean(error && error.telegramUncertain) ? 0 : 1;
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_ROW_ABORTED', key, cleanError_(error));
    }
  });
  return result;
}

function sendPaymentReminderRow_(spreadsheet, sheet, rowNumber, now, activeEpoch, expectedKey) {
  const columns = BILLING.REMINDER_COLUMNS;
  let key = String(expectedKey || '').trim();
  if (!key) key = String(sheet.getRange(rowNumber, 1).getDisplayValue() || '').trim();
  let record = readDocumentRowByKey_(sheet, key, rowNumber);
  let row = record.values;
  rowNumber = record.rowNumber;
  const identity = reminderDeliveryIdentity_(row);
  if (isTruthy_(row[columns.PAID - 1])) {
    markPaymentReminderPaid_(spreadsheet, sheet, rowNumber, key);
    return 'paid';
  }
  const problem = paymentReminderEligibilityProblem_(row);
  if (problem || !shouldProcessPaymentReminderRow_(row, now, activeEpoch)) {
    if (problem) markPaymentReminderError_(spreadsheet, sheet, rowNumber, key, problem);
    return problem ? 'error' : 'deferred';
  }

  sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
    BILLING.REMINDER_STATUS.UNCERTAIN,
    BILLING.REMINDER_INTENT,
    '',
    'Отправка начата. До сохранения message_id автоматический повтор заблокирован.',
  ]]);
  SpreadsheetApp.flush();
  logSystem_(spreadsheet, 'INFO', 'REMINDER_INTENT', key, 'Намерение отправки сохранено до запроса Telegram.');

  record = readDocumentRowByKey_(sheet, key, rowNumber);
  assertDeliveryIdentity_(reminderDeliveryIdentity_(record.values), identity, 'Строка напоминания');
  rowNumber = record.rowNumber;
  row = record.values;
  if (isTruthy_(row[columns.PAID - 1])) {
    markPaymentReminderPaid_(spreadsheet, sheet, rowNumber, key);
    return 'paid';
  }

  const recipient = {
    chatId: String(row[18] || ''),
    topicId: String(row[19] || ''),
  };
  if (String(row[columns.STATUS - 1] || '') !== BILLING.REMINDER_STATUS.UNCERTAIN ||
      String(row[columns.MESSAGE_ID - 1] || '') !== BILLING.REMINDER_INTENT) {
    throw new Error('Маркер отправки напоминания изменился до запроса Telegram.');
  }
  let messageId;
  try {
    messageId = sendTelegramMessage_(recipient, buildPaymentReminderText_(row));
  } catch (error) {
    const message = cleanError_(error);
    try {
      record = readDocumentRowByKey_(sheet, key, rowNumber);
      assertDeliveryIdentity_(reminderDeliveryIdentity_(record.values), identity, 'Строка напоминания');
      rowNumber = record.rowNumber;
    } catch (rowError) {
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_STATE_ROW_LOST', key, message + ' ' + cleanError_(rowError));
      if (error && error.telegramUncertain) return 'uncertain';
      return 'error';
    }
    const currentHasIntent =
      String(record.values[columns.STATUS - 1] || '') === BILLING.REMINDER_STATUS.UNCERTAIN &&
      String(record.values[columns.MESSAGE_ID - 1] || '') === BILLING.REMINDER_INTENT;
    if (!currentHasIntent) {
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_INTENT_CHANGED', key, 'Состояние изменилось во время запроса Telegram; ответ не записан автоматически.');
      return error && error.telegramUncertain ? 'uncertain' : 'error';
    }
    if (error && error.telegramMigrateToChatId) {
      const oldId = recipient.chatId;
      const newId = String(error.telegramMigrateToChatId);
      applyChatMigration_(spreadsheet, oldId, newId);
      sheet.getRange(rowNumber, 19).setValue(newId);
      sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
        BILLING.REMINDER_STATUS.WAITING,
        '',
        '',
        'Telegram изменил chat_id с ' + oldId + ' на ' + newId + '. Повтор будет выполнен следующим запуском.',
      ]]);
      SpreadsheetApp.flush();
      logSystem_(spreadsheet, 'WARN', 'REMINDER_CHAT_MIGRATED', key, 'chat_id: ' + oldId + ' -> ' + newId + '.');
      return 'deferred';
    }
    if (error && error.telegramRateLimited) {
      const retryAfterSeconds = Math.max(Number(error.telegramRetryAfterSeconds) || 60, 60);
      sheet.getRange(rowNumber, columns.DUE_AT, 1, 5).setValues([[
        new Date(Date.now() + retryAfterSeconds * 1000),
        BILLING.REMINDER_STATUS.WAITING,
        '',
        '',
        message,
      ]]);
      SpreadsheetApp.flush();
      logSystem_(spreadsheet, 'WARN', 'REMINDER_RATE_LIMITED', key, message);
      return 'deferred';
    }
    if (error && error.telegramUncertain) {
      try {
        sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
          BILLING.REMINDER_STATUS.UNCERTAIN,
          BILLING.REMINDER_INTENT,
          '',
          message,
        ]]);
        SpreadsheetApp.flush();
      } catch (ignored) {}
      logSystem_(spreadsheet, 'ERROR', 'REMINDER_UNCERTAIN', key, message);
      return 'uncertain';
    }
    try {
      sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
        BILLING.REMINDER_STATUS.ERROR, '', '', message,
      ]]);
      SpreadsheetApp.flush();
    } catch (storageError) {
      throw telegramError_('Не удалось безопасно снять маркер отправки напоминания. Проверьте чат вручную.', true);
    }
    logSystem_(spreadsheet, 'ERROR', 'REMINDER_FAILED', key, message);
    return 'error';
  }

  try {
    record = readDocumentRowByKey_(sheet, key, rowNumber);
    assertDeliveryIdentity_(reminderDeliveryIdentity_(record.values), identity, 'Строка напоминания');
    rowNumber = record.rowNumber;
    row = record.values;
    if (String(row[columns.STATUS - 1] || '') !== BILLING.REMINDER_STATUS.UNCERTAIN ||
        String(row[columns.MESSAGE_ID - 1] || '') !== BILLING.REMINDER_INTENT ||
        String(row[18] || '') !== recipient.chatId || String(row[19] || '') !== recipient.topicId) {
      throw new Error('Маркер отправки или получатель изменился после ответа Telegram.');
    }
    sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
      BILLING.REMINDER_STATUS.SENT,
      String(messageId),
      new Date(),
      '',
    ]]);
    SpreadsheetApp.flush();
  } catch (error) {
    logAcceptedDeliveryWithoutRow_(
      spreadsheet, 'REMINDER_ACCEPTED_STATE_LOST', key, recipient, messageId, cleanError_(error)
    );
    throw telegramError_('Telegram принял напоминание, но message_id не удалось надежно сохранить. Проверьте чат вручную.', true);
  }
  logSystem_(spreadsheet, 'INFO', 'REMINDER_SENT', key, 'Одно напоминание отправлено.');
  return 'sent';
}

function sendTelegramMessage_(recipient, message) {
  const token = requireTelegramToken_();
  const payload = {
    chat_id: String(recipient.chatId),
    text: String(message),
  };
  if (recipient.topicId) payload.message_thread_id = String(recipient.topicId);
  const response = fetchTelegram_(token, 'sendMessage', payload, {
    safeServerRetry: false,
    transportFailureIsUncertain: true,
    maxRateLimitSleepSeconds: BILLING.REMINDER_MAX_RATE_LIMIT_SLEEP_SECONDS,
  });
  if (!response.result || response.result.message_id == null) {
    throw telegramError_('Telegram принял напоминание, но не вернул message_id. Проверьте чат вручную.', true);
  }
  return response.result.message_id;
}

function paymentReminderEligibilityProblem_(row) {
  if (row[7] !== BILLING.STATUS.READY) return 'Комплект документов больше не находится в статусе ГОТОВО.';
  if (row[12] !== BILLING.TELEGRAM_STATUS.SENT) return 'Счет и акт не подтверждены как отправленные.';
  if (!isPersistedMessageId_(row[13]) || !isPersistedMessageId_(row[14])) {
    return 'В журнале не сохранены оба message_id счета и акта.';
  }
  if (!String(row[18] || '').trim()) return 'В снимке строки отсутствует Telegram chat_id.';
  return '';
}

function shouldProcessPaymentReminderRow_(row, now, activeEpoch) {
  if (String(row[BILLING.REMINDER_COLUMNS.STATUS - 1] || '') !== BILLING.REMINDER_STATUS.WAITING) return false;
  if (!activeEpoch || String(row[BILLING.REMINDER_COLUMNS.EPOCH - 1] || '') !== activeEpoch) return false;
  if (isTruthy_(row[BILLING.REMINDER_COLUMNS.PAID - 1])) return false;
  if (paymentReminderEligibilityProblem_(row)) return false;
  const dueAtMs = dateTimeMillis_(row[BILLING.REMINDER_COLUMNS.DUE_AT - 1]);
  return Number.isFinite(dueAtMs) && dueAtMs <= now.getTime();
}

function reminderDueAt_(sentAt) {
  const sentAtMs = dateTimeMillis_(sentAt);
  if (!Number.isFinite(sentAtMs)) throw new Error('Не удалось определить время отправки комплекта.');
  return new Date(sentAtMs + BILLING.REMINDER_DELAY_MS);
}

function dateTimeMillis_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) return value.getTime();
  const parsed = new Date(value);
  return isNaN(parsed.getTime()) ? NaN : parsed.getTime();
}

function buildPaymentReminderText_(row) {
  const number = String(row[4] || '').trim();
  const documentDate = formatDocDate_(parseDate_(row[5]));
  const amountCents = Math.round(Number(row[6]) * 100);
  if (!number || !Number.isFinite(amountCents)) throw new Error('В строке не заполнены номер, дата или сумма счета.');
  return 'Добрый день! Напоминаю про оплату счета №' + number + ' от ' + documentDate +
    ' на сумму ' + formatMoneyCents_(amountCents) + ' BYN. ' +
    'Если счет уже оплачен, пожалуйста, не учитывайте это сообщение.';
}

function markPaymentReminderPaid_(spreadsheet, sheet, rowNumber, key) {
  const columns = BILLING.REMINDER_COLUMNS;
  rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
  sheet.getRange(rowNumber, columns.DUE_AT, 1, 5).setValues([[
    '', BILLING.REMINDER_STATUS.PAID, '', '', '',
  ]]);
  SpreadsheetApp.flush();
  logSystem_(spreadsheet, 'INFO', 'REMINDER_CANCELLED_PAID', String(key || ''), 'Напоминание отменено по флажку «Оплачен».');
}

function markPaymentReminderError_(spreadsheet, sheet, rowNumber, key, message, status) {
  const columns = BILLING.REMINDER_COLUMNS;
  rowNumber = findDocumentRowByKey_(sheet, key, rowNumber);
  sheet.getRange(rowNumber, columns.STATUS, 1, 4).setValues([[
    status || BILLING.REMINDER_STATUS.ERROR,
    '',
    '',
    cleanError_(message),
  ]]);
  SpreadsheetApp.flush();
  logSystem_(spreadsheet, 'ERROR', 'REMINDER_INVALID', String(key || ''), cleanError_(message));
}

function cancelPendingPaymentReminders_(spreadsheet, activeEpoch) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet || sheet.getLastRow() < 2) return 0;
  const columns = BILLING.REMINDER_COLUMNS;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues();
  let cancelled = 0;
  rows.forEach(function (row, index) {
    const key = String(row[0] || '').trim();
    if (!key) return;
    const status = row[columns.STATUS - 1];
    const rowEpoch = row[columns.EPOCH - 1];
    if (status !== BILLING.REMINDER_STATUS.WAITING && status !== BILLING.REMINDER_STATUS.ERROR) return;
    if (activeEpoch && rowEpoch !== activeEpoch) return;
    const rowNumber = findDocumentRowByKey_(sheet, key, index + 2);
    sheet.getRange(rowNumber, columns.DUE_AT, 1, 5).setValues([[
      '', BILLING.REMINDER_STATUS.NOT_CONFIGURED, '', '', 'Напоминания отключены пользователем.',
    ]]);
    cancelled += 1;
  });
  SpreadsheetApp.flush();
  return cancelled;
}

function isPaymentRemindersEnabled_() {
  const state = readReminderTriggerState_();
  return state.enabled && state.enabledAt > 0 && Boolean(state.epoch) && Boolean(state.activeTriggerUid);
}

function getReminderSpreadsheet_() {
  const id = PropertiesService.getScriptProperties().getProperty(BILLING.REMINDER_SPREADSHEET_ID_PROPERTY);
  if (id) return SpreadsheetApp.openById(id);
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Не сохранен ID таблицы для часового триггера. Включите напоминания заново.');
  return spreadsheet;
}

function generateDocument_(templateId, folder, name, replacements, itemCount, createdFileIds) {
  const docFile = DriveApp.getFileById(templateId).makeCopy(sanitizeDriveName_(name), folder);
  createdFileIds.push(docFile.getId());
  const document = DocumentApp.openById(docFile.getId());
  const body = document.getBody();
  if (itemCount < 2) removeTableRowContaining_(body, '{{ITEM2_NAME}}');
  replaceAll_(body, replacements);
  const header = document.getHeader();
  const footer = document.getFooter();
  if (header) replaceAll_(header, replacements);
  if (footer) replaceAll_(footer, replacements);

  const remaining = findPlaceholdersInDocument_(document);
  if (remaining.length) {
    throw new Error('В документе остались плейсхолдеры: ' + remaining.join(', '));
  }
  document.saveAndClose();

  const pdfName = sanitizeDriveName_(name) + '.pdf';
  const pdfBlob = exportPdfBlobWithRetry_(docFile.getId(), pdfName);
  const pdfFile = folder.createFile(pdfBlob);
  createdFileIds.push(pdfFile.getId());
  return {
    docUrl: 'https://docs.google.com/document/d/' + docFile.getId() + '/edit',
    pdfUrl: pdfFile.getUrl(),
  };
}

function exportPdfBlobWithRetry_(documentId, pdfName) {
  let lastError = null;
  for (let attempt = 0; attempt < BILLING.PDF_EXPORT_DELAYS_MS.length; attempt += 1) {
    Utilities.sleep(BILLING.PDF_EXPORT_DELAYS_MS[attempt]);
    try {
      const blob = DriveApp.getFileById(documentId).getAs(MimeType.PDF).setName(pdfName);
      if (blob.getBytes().length < BILLING.MIN_PDF_BYTES) {
        lastError = new Error('PDF имеет подозрительно маленький размер.');
        continue;
      }
      const pageCount = countPdfPages_(blob);
      if (pageCount === 1) return blob;
      if (pageCount > 1) {
        throw new Error('Документ занимает ' + pageCount + ' стр. Допустима ровно одна страница. Сократите текст или поправьте шаблон.');
      }
      lastError = new Error('Не удалось определить количество страниц PDF.');
    } catch (error) {
      if (/Допустима ровно одна страница/.test(cleanError_(error))) throw error;
      lastError = error;
    }
  }
  throw new Error('Не удалось получить готовый PDF после повторных попыток: ' + cleanError_(lastError));
}

function countPdfPages_(blob) {
  return countPdfPagesFromText_(blob.getDataAsString('ISO-8859-1'));
}

function countPdfPagesFromText_(text) {
  const source = String(text || '');
  if (source.slice(0, 8).indexOf('%PDF-') !== 0) return 0;
  // Objects stored in /ObjStm streams cannot be inspected reliably without a full
  // PDF decoder. Fail closed instead of accepting a possibly hidden root page tree.
  if (/\/Type\s*\/ObjStm\b|\/ObjStm\b/.test(source)) return 0;
  const counts = [];
  let match;
  const afterType = /\/Type\s*\/Pages\b[\s\S]{0,500}?\/Count\s+(\d+)/g;
  while ((match = afterType.exec(source)) !== null) counts.push(Number(match[1]));
  const beforeType = /\/Count\s+(\d+)[\s\S]{0,500}?\/Type\s*\/Pages\b/g;
  while ((match = beforeType.exec(source)) !== null) counts.push(Number(match[1]));
  const pageLeaves = (source.match(/\/Type\s*\/Page\b/g) || []).length;
  const validCounts = counts.filter(function (count) { return Number.isInteger(count) && count > 0; });
  if (!validCounts.length) return pageLeaves;
  const treeCount = Math.max.apply(null, validCounts);
  // If both representations are visible they must agree. A mismatch means that
  // the raw structure is only partially observable, so export must be rejected.
  if (pageLeaves && pageLeaves !== treeCount) return 0;
  return treeCount;
}

function buildReplacements_(settings, client, items, number, documentDate, periodLabel, totalCents) {
  const item1 = items[0] || emptyItem_();
  const item2 = items[1] || emptyItem_();
  return {
    '{{SELLER_NAME}}': settings.SELLER_NAME,
    '{{SELLER_UNP}}': settings.SELLER_UNP,
    '{{SELLER_ADDRESS}}': settings.SELLER_ADDRESS,
    '{{SELLER_BANK}}': settings.SELLER_BANK,
    '{{SELLER_ACCOUNT}}': settings.SELLER_ACCOUNT,
    '{{SELLER_BIC}}': settings.SELLER_BIC,
    '{{NUMBER}}': String(number),
    '{{DOC_DATE}}': formatDocDate_(documentDate),
    '{{CONTRACT_NUMBER}}': client.contractNumber,
    '{{CONTRACT_DATE}}': formatDocDate_(parseDate_(client.contractDate)),
    '{{PERIOD}}': periodLabel,
    '{{CLIENT_NAME}}': client.legalName,
    '{{CLIENT_UNP}}': client.unp,
    '{{CLIENT_ADDRESS}}': client.address,
    '{{CLIENT_ACCOUNT}}': client.account,
    '{{CLIENT_BANK}}': client.bank,
    '{{ITEM1_NAME}}': item1.name,
    '{{ITEM1_UNIT}}': item1.unit,
    '{{ITEM1_QTY}}': formatQuantity_(item1.quantity),
    '{{ITEM1_PRICE}}': formatMoneyCents_(item1.priceCents),
    '{{ITEM1_TOTAL}}': formatMoneyCents_(item1.totalCents),
    '{{ITEM2_NAME}}': item2.name,
    '{{ITEM2_UNIT}}': item2.unit,
    '{{ITEM2_QTY}}': item2.name ? formatQuantity_(item2.quantity) : '',
    '{{ITEM2_PRICE}}': item2.name ? formatMoneyCents_(item2.priceCents) : '',
    '{{ITEM2_TOTAL}}': item2.name ? formatMoneyCents_(item2.totalCents) : '',
    '{{TOTAL}}': formatMoneyCents_(totalCents),
    '{{TOTAL_WORDS}}': numberToWordsRubles_(totalCents / 100),
    '{{ITEM_COUNT}}': String(items.length),
    '{{DIRECTOR_NAME}}': settings.DIRECTOR_NAME,
    '{{CLIENT_DIRECTOR}}': client.director,
  };
}

function replaceAll_(container, replacements) {
  Object.keys(replacements).forEach(function (placeholder) {
    const pattern = placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const value = replacements[placeholder] == null ? '' : String(replacements[placeholder]);
    container.replaceText(pattern, escapeReplacementText_(value));
  });
}

function escapeReplacementText_(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\$/g, '\\$');
}

function findPlaceholdersInDocument_(document) {
  let text = document.getBody().getText();
  const header = document.getHeader();
  const footer = document.getFooter();
  if (header) text += '\n' + header.getText();
  if (footer) text += '\n' + footer.getText();
  return uniqueStrings_((text.match(/\{\{[^{}]+\}\}/g) || []).sort());
}

function removeTableRowContaining_(body, marker) {
  const tables = body.getTables();
  for (let t = 0; t < tables.length; t += 1) {
    const table = tables[t];
    for (let r = table.getNumRows() - 1; r >= 0; r -= 1) {
      if (table.getRow(r).getText().indexOf(marker) !== -1) {
        table.removeRow(r);
        return;
      }
    }
  }
  throw new Error('В шаблоне не найдена строка второй услуги: ' + marker);
}

function validateProject_(spreadsheet, options) {
  options = options || {};
  const errors = [];
  const warnings = [];
  let documentDate = null;
  validateSheetHeaders_(spreadsheet, errors);
  const settings = readSettings_(spreadsheet);

  const requiredSettings = [
    'SELLER_NAME', 'SELLER_UNP', 'SELLER_ADDRESS', 'SELLER_ACCOUNT', 'SELLER_BANK',
    'SELLER_BIC', 'DIRECTOR_NAME', 'INVOICE_TEMPLATE_ID', 'ACT_TEMPLATE_ID',
    'OUTPUT_FOLDER_ID', 'NEXT_NUMBER', 'TIMEZONE',
  ];
  requiredSettings.forEach(function (key) {
    if (!settings[key]) errors.push('Не заполнена настройка ' + key + '.');
  });
  if (settings.NEXT_NUMBER && (!Number.isInteger(Number(settings.NEXT_NUMBER)) || Number(settings.NEXT_NUMBER) < 1)) {
    errors.push('NEXT_NUMBER должен быть положительным целым числом.');
  }
  if (settings.TIMEZONE) {
    try { Utilities.formatDate(new Date(), settings.TIMEZONE, 'yyyy-MM-dd HH:mm'); }
    catch (error) { errors.push('Некорректный TIMEZONE: ' + cleanError_(error)); }
  }

  if (!options.skipPanelDates) {
    try {
      const panel = spreadsheet.getSheetByName(BILLING.SHEETS.PANEL);
      const periodDate = parseDate_(panel.getRange('B4').getValue() || panel.getRange('B4').getDisplayValue());
      documentDate = parseDate_(panel.getRange('B5').getValue() || panel.getRange('B5').getDisplayValue());
      if (documentDate.getFullYear() !== periodDate.getFullYear() || documentDate.getMonth() !== periodDate.getMonth()) {
        warnings.push('Дата документов находится вне выбранного месяца.');
      }
    } catch (error) {
      errors.push(cleanError_(error));
    }
  }

  const clients = validateClients_(spreadsheet, errors, warnings);
  validateContracts_(spreadsheet, clients, errors, warnings, documentDate);
  validateServices_(spreadsheet, clients, errors, warnings);
  validateDocumentJournal_(spreadsheet, errors, warnings);

  if (options.checkTemplates && settings.INVOICE_TEMPLATE_ID) {
    validateTemplate_(settings.INVOICE_TEMPLATE_ID, BILLING.INVOICE_PLACEHOLDERS, 'счета', errors);
  }
  if (options.checkTemplates && settings.ACT_TEMPLATE_ID) {
    validateTemplate_(settings.ACT_TEMPLATE_ID, BILLING.ACT_PLACEHOLDERS, 'акта', errors);
  }
  if (settings.OUTPUT_FOLDER_ID) {
    try {
      DriveApp.getFolderById(settings.OUTPUT_FOLDER_ID).getName();
    } catch (error) {
      errors.push('Папка готовых документов недоступна: ' + cleanError_(error));
    }
  }

  if (options.requireTelegramForAll) {
    clients.filter(function (client) { return client.active; }).forEach(function (client) {
      if (!client.chatId) errors.push(client.shortName + ': не заполнен Telegram chat_id.');
      if (client.topicId && !client.chatId) errors.push(client.shortName + ': topic_id указан без chat_id.');
    });
  }
  if (options.checkTelegram) validateTelegramSetup_(clients, errors, warnings, options.requireTelegramForAll);
  return { errors: uniqueStrings_(errors), warnings: uniqueStrings_(warnings) };
}

function validateSheetHeaders_(spreadsheet, errors) {
  const required = [
    [BILLING.SHEETS.CLIENTS, BILLING.HEADERS.CLIENTS],
    [BILLING.SHEETS.CONTRACTS, BILLING.HEADERS.CONTRACTS],
    [BILLING.SHEETS.SERVICES, BILLING.HEADERS.SERVICES],
    [BILLING.SHEETS.DOCUMENTS, BILLING.HEADERS.DOCUMENTS],
    [BILLING.SHEETS.SETTINGS, BILLING.HEADERS.SETTINGS],
    [BILLING.SHEETS.TELEGRAM, BILLING.HEADERS.TELEGRAM],
  ];
  [BILLING.SHEETS.PANEL, BILLING.SHEETS.COMPANY, BILLING.SHEETS.CLIENTS, BILLING.SHEETS.CONTRACTS, BILLING.SHEETS.SERVICES,
    BILLING.SHEETS.DOCUMENTS, BILLING.SHEETS.SETTINGS, BILLING.SHEETS.TELEGRAM].forEach(function (name) {
    if (!spreadsheet.getSheetByName(name)) errors.push('Не найден лист «' + name + '».');
  });
  required.forEach(function (entry) {
    const sheet = spreadsheet.getSheetByName(entry[0]);
    if (!sheet) return;
    const actual = sheet.getRange(1, 1, 1, entry[1].length).getDisplayValues()[0];
    entry[1].forEach(function (expected, index) {
      if (actual[index] !== expected) {
        errors.push('Лист «' + entry[0] + '»: столбец ' + (index + 1) + ' должен называться «' + expected + '».');
      }
    });
  });
}

function validateClients_(spreadsheet, errors, warnings) {
  const clients = readClients_(spreadsheet);
  const ids = new Set();
  const names = new Set();
  clients.forEach(function (client) {
    if (ids.has(client.id)) errors.push('Дублируется код клиента: ' + client.id + '.');
    ids.add(client.id);
    if (names.has(client.shortName)) errors.push('Дублируется короткое имя клиента: ' + client.shortName + '.');
    names.add(client.shortName);
    if (!client.active) return;
    const required = {
      'код клиента': client.id,
      'короткое имя': client.shortName,
      'юридическое наименование': client.legalName,
      'УНП': client.unp,
      'юридический адрес': client.address,
      'расчетный счет': client.account,
      'банк': client.bank,
      'номер договора': client.contractNumber,
      'дата договора': client.contractDate,
      'директор заказчика': client.director,
    };
    Object.keys(required).forEach(function (label) {
      if (!required[label]) errors.push((client.shortName || client.id || 'Клиент') + ': не заполнено поле «' + label + '».');
    });
    if (client.contractDate) {
      try { parseDate_(client.contractDate); } catch (error) { errors.push(client.shortName + ': ' + cleanError_(error)); }
    }
    if (client.topicId && !client.chatId) errors.push(client.shortName + ': topic_id указан без chat_id.');
  });
  if (!clients.some(function (client) { return client.active; })) errors.push('Нет активных клиентов.');
  return clients;
}

function validateContracts_(spreadsheet, clients, errors, warnings, documentDate) {
  const contracts = readContracts_(spreadsheet);
  const clientIds = new Set(clients.map(function (client) { return client.id; }));
  const activeClientIds = new Set(clients.filter(function (client) { return client.active; })
    .map(function (client) { return client.id; }));
  const contractIds = new Set();
  const primaryCounts = new Map();
  const allowedStatuses = ['ДЕЙСТВУЕТ', 'ЗАВЕРШЁН', 'ЧЕРНОВИК'];

  contracts.forEach(function (contract) {
    const label = 'Договоры, строка ' + contract.rowNumber + ': ';
    if (!contract.id) errors.push(label + 'не заполнен ID договора.');
    else if (contractIds.has(contract.id)) errors.push('Дублируется ID договора: ' + contract.id + '.');
    else contractIds.add(contract.id);
    if (!contract.clientId) errors.push(label + 'не заполнен код клиента.');
    else if (!clientIds.has(contract.clientId)) errors.push(label + 'неизвестный код клиента ' + contract.clientId + '.');
    if (!contract.number) errors.push(label + 'не заполнен номер договора.');
    if (!contract.date) errors.push(label + 'не заполнена дата договора.');
    else {
      try { parseDate_(contract.date); } catch (error) { errors.push(label + cleanError_(error)); }
    }
    if (contract.status && allowedStatuses.indexOf(contract.status) === -1) {
      errors.push(label + 'статус должен быть ДЕЙСТВУЕТ, ЗАВЕРШЁН или ЧЕРНОВИК.');
    }
    if (!contract.status) errors.push(label + 'не заполнен статус.');
    if (contract.validFrom) {
      try { parseDate_(contract.validFrom); } catch (error) { errors.push(label + 'некорректная дата начала действия.'); }
    }
    if (contract.validTo) {
      try { parseDate_(contract.validTo); } catch (error) { errors.push(label + 'некорректная дата окончания действия.'); }
    }
    if (contract.validFrom && contract.validTo) {
      try {
        if (parseDate_(contract.validTo).getTime() < parseDate_(contract.validFrom).getTime()) {
          errors.push(label + 'дата окончания раньше даты начала.');
        }
      } catch (ignored) {}
    }
    if (contract.paymentDays !== '' &&
        (!Number.isInteger(Number(contract.paymentDays)) || Number(contract.paymentDays) < 0)) {
      errors.push(label + 'срок оплаты должен быть целым числом не меньше нуля.');
    }
    if (contract.primary) {
      primaryCounts.set(contract.clientId, (primaryCounts.get(contract.clientId) || 0) + 1);
      if (contract.status !== 'ДЕЙСТВУЕТ') errors.push(label + 'основной договор должен иметь статус ДЕЙСТВУЕТ.');
      if (documentDate instanceof Date && !Number.isNaN(documentDate.getTime())) {
        try {
          if (contract.validFrom && documentDate.getTime() < parseDate_(contract.validFrom).getTime()) {
            errors.push(label + 'основной договор еще не действует на дату документов.');
          }
          if (contract.validTo && documentDate.getTime() > parseDate_(contract.validTo).getTime()) {
            errors.push(label + 'основной договор уже не действует на дату документов.');
          }
        } catch (ignored) {
          // A readable date-format error was already added above.
        }
      }
    }
    if (contract.clientId && !activeClientIds.has(contract.clientId)) {
      warnings.push(label + 'договор относится к неактивному клиенту.');
    }
  });

  activeClientIds.forEach(function (clientId) {
    const count = primaryCounts.get(clientId) || 0;
    if (count === 0) errors.push('Для активного клиента ' + clientId + ' не выбран основной договор.');
    if (count > 1) errors.push('Для активного клиента ' + clientId + ' выбрано несколько основных договоров.');
  });
}

function validateServices_(spreadsheet, clients, errors, warnings) {
  const clientIds = new Set(clients.map(function (client) { return client.id; }));
  const activeIds = new Set(clients.filter(function (client) { return client.active; }).map(function (client) { return client.id; }));
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.SERVICES);
  const counts = new Map();
  const orders = new Map();
  if (!sheet || sheet.getLastRow() < 2) {
    errors.push('На листе «Услуги» нет строк услуг.');
    return;
  }
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getValues();
  rows.forEach(function (row, index) {
    const rowNumber = index + 2;
    const clientId = String(row[0] || '').trim();
    if (!clientId && !row[2]) return;
    if (!clientIds.has(clientId)) errors.push('Услуги, строка ' + rowNumber + ': неизвестный код клиента ' + clientId + '.');
    if (!String(row[2] || '').trim()) errors.push('Услуги, строка ' + rowNumber + ': не заполнено название услуги.');
    if (!String(row[3] || '').trim()) errors.push('Услуги, строка ' + rowNumber + ': не заполнена единица измерения.');
    const quantity = Number(row[4]);
    const price = Number(row[5]);
    if (!Number.isFinite(quantity) || quantity <= 0) errors.push('Услуги, строка ' + rowNumber + ': количество должно быть больше нуля.');
    if (!Number.isFinite(price) || price < 0) errors.push('Услуги, строка ' + rowNumber + ': цена должна быть числом не меньше нуля.');
    if (Number.isFinite(price) && Math.abs(price * 100 - Math.round(price * 100)) > 0.000001) {
      errors.push('Услуги, строка ' + rowNumber + ': цена должна иметь не более двух знаков после запятой.');
    }
    const order = Number(row[1]);
    if (!Number.isInteger(order) || order < 1) errors.push('Услуги, строка ' + rowNumber + ': порядок должен быть положительным целым числом.');
    const orderKey = clientId + '|' + order;
    if (orders.has(orderKey)) errors.push('У клиента ' + clientId + ' дублируется порядок услуги ' + order + '.');
    orders.set(orderKey, true);
    counts.set(clientId, (counts.get(clientId) || 0) + 1);
  });
  activeIds.forEach(function (clientId) {
    const count = counts.get(clientId) || 0;
    if (!count) errors.push('У активного клиента ' + clientId + ' нет услуг.');
    if (count > BILLING.MAX_ITEMS) errors.push('У клиента ' + clientId + ' больше ' + BILLING.MAX_ITEMS + ' услуг.');
  });
  counts.forEach(function (count, clientId) {
    if (!activeIds.has(clientId)) warnings.push('Есть услуги неактивного клиента ' + clientId + '.');
  });
}

function validateDocumentJournal_(spreadsheet, errors, warnings) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet || sheet.getLastRow() < 2) return;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues();
  const keys = new Set();
  const numbers = new Set();
  rows.forEach(function (row, index) {
    const rowNumber = index + 2;
    const key = row[0];
    const number = row[4];
    if (!key) {
      warnings.push('Документы, строка ' + rowNumber + ': пустой ключ.');
    } else if (keys.has(key)) {
      errors.push('Документы: дублируется ключ ' + key + '.');
    } else {
      keys.add(key);
    }
    if (!number) {
      warnings.push('Документы, строка ' + rowNumber + ': пустой номер.');
    } else if (numbers.has(number)) {
      errors.push('Документы: дублируется номер ' + number + '.');
    } else {
      numbers.add(number);
    }
    if (row[12] === BILLING.TELEGRAM_STATUS.UNCERTAIN &&
        row[13] !== BILLING.SEND_INTENT && row[14] !== BILLING.SEND_INTENT) {
      warnings.push('Документы, строка ' + rowNumber + ': НЕОПРЕДЕЛЕННО без маркера незавершенной отправки. Проверьте чат вручную.');
    }
    const reminderStatus = row[BILLING.REMINDER_COLUMNS.STATUS - 1];
    const reminderMessageId = row[BILLING.REMINDER_COLUMNS.MESSAGE_ID - 1];
    const reminderDueAt = row[BILLING.REMINDER_COLUMNS.DUE_AT - 1];
    const reminderSentAt = row[BILLING.REMINDER_COLUMNS.SENT_AT - 1];
    const reminderEpoch = row[BILLING.REMINDER_COLUMNS.EPOCH - 1];
    if (reminderStatus === BILLING.REMINDER_STATUS.UNCERTAIN && reminderMessageId !== BILLING.REMINDER_INTENT) {
      warnings.push('Документы, строка ' + rowNumber + ': напоминание НЕОПРЕДЕЛЕННО без маркера намерения. Проверьте чат вручную.');
    }
    if (reminderStatus === BILLING.REMINDER_STATUS.WAITING && !reminderDueAt) {
      errors.push('Документы, строка ' + rowNumber + ': для ожидающего напоминания не заполнено время.');
    }
    if (reminderStatus === BILLING.REMINDER_STATUS.WAITING && !reminderEpoch) {
      errors.push('Документы, строка ' + rowNumber + ': ожидающее напоминание не связано с эпохой запуска.');
    }
    if (reminderStatus === BILLING.REMINDER_STATUS.ERROR && !reminderEpoch) {
      warnings.push('Документы, строка ' + rowNumber + ': ошибка напоминания не связана с действующей эпохой.');
    }
    if (reminderStatus === BILLING.REMINDER_STATUS.SENT &&
        (!isPersistedMessageId_(reminderMessageId) || !reminderSentAt)) {
      errors.push('Документы, строка ' + rowNumber + ': отправленное напоминание не имеет message_id или времени отправки.');
    }
  });
}

function validateTemplate_(templateId, requiredPlaceholders, label, errors) {
  try {
    const file = DriveApp.getFileById(templateId);
    if (file.getMimeType() !== MimeType.GOOGLE_DOCS) {
      errors.push('Шаблон ' + label + ' должен быть нативным Google Docs.');
      return;
    }
    const document = DocumentApp.openById(templateId);
    let text = document.getBody().getText();
    const header = document.getHeader();
    const footer = document.getFooter();
    if (header) text += '\n' + header.getText();
    if (footer) text += '\n' + footer.getText();
    requiredPlaceholders.forEach(function (placeholder) {
      if (text.indexOf(placeholder) === -1) errors.push('Шаблон ' + label + ': отсутствует ' + placeholder + '.');
    });
  } catch (error) {
    errors.push('Шаблон ' + label + ' недоступен: ' + cleanError_(error));
  }
}

function validateTelegramSetup_(clients, errors, warnings, strictChats) {
  const token = getTelegramToken_();
  if (!token) {
    errors.push('Не сохранен токен Telegram-бота.');
    return;
  }
  try {
    const me = telegramJsonWithToken_(token, 'getMe', {}, true);
    const webhook = telegramJsonWithToken_(token, 'getWebhookInfo', {}, true);
    if (webhook.result && webhook.result.url) {
      errors.push('У бота установлен webhook. Обновление списка групп через getUpdates работать не будет.');
    }
    clients.filter(function (client) { return client.active && client.chatId; }).forEach(function (client) {
      try {
        telegramJsonWithToken_(token, 'getChat', { chat_id: client.chatId }, true);
      } catch (error) {
        const message = client.shortName + ': бот не подтвердил доступ к chat_id ' + client.chatId + '. ' + cleanError_(error);
        if (strictChats) errors.push(message);
        else warnings.push(message);
      }
    });
    if (!me.result || !me.result.id) errors.push('Telegram getMe не вернул ID бота.');
  } catch (error) {
    errors.push(cleanError_(error));
  }
}

function buildCreationPreview_(clients, servicesByClient, periodDate, documentDate, autoSend, blocked, warnings) {
  const lines = [
    'Период: ' + periodLabel_(periodDate),
    'Дата документов: ' + formatDocDate_(documentDate),
    'Новых комплектов: ' + clients.length,
    'Уже есть в журнале: ' + blocked,
    'Автоотправка: ' + (autoSend ? 'ДА' : 'НЕТ'),
    '',
  ];
  clients.forEach(function (client) {
    const total = formatMoneyCents_(totalItemsCents_(servicesByClient.get(client.id)));
    lines.push('- ' + client.shortName + ': ' + total + ' BYN' +
      (autoSend ? ', chat_id ' + (client.chatId || 'не указан') + (client.topicId ? ', topic_id ' + client.topicId : '') : ''));
  });
  if (warnings.length) lines.push('', 'Предупреждения:', warnings.join('\n'));
  return lines.join('\n');
}

function formatValidationReport_(report) {
  const lines = [];
  if (report.errors.length) {
    lines.push('Ошибки:');
    report.errors.forEach(function (message) { lines.push('- ' + message); });
  }
  if (report.warnings.length) {
    if (lines.length) lines.push('');
    lines.push('Предупреждения:');
    report.warnings.forEach(function (message) { lines.push('- ' + message); });
  }
  if (!lines.length) lines.push('Ошибок не найдено. Можно создавать документы.');
  return lines.join('\n');
}

function readSettings_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.SETTINGS);
  if (!sheet) return {};
  const rows = Math.max(sheet.getLastRow() - 1, 1);
  const values = sheet.getRange(2, 1, rows, 2).getDisplayValues();
  const settings = {};
  values.forEach(function (row) {
    if (row[0]) settings[row[0].trim()] = row[1].trim();
  });
  const company = spreadsheet.getSheetByName(BILLING.SHEETS.COMPANY);
  if (company) {
    Object.keys(BILLING.COMPANY_SETTING_CELLS).forEach(function (key) {
      const value = String(company.getRange(BILLING.COMPANY_SETTING_CELLS[key]).getDisplayValue() || '').trim();
      settings[key] = value;
    });
  }
  return settings;
}

function updateSetting_(spreadsheet, key, value) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.SETTINGS);
  const match = sheet.getRange(1, 1, sheet.getLastRow(), 1)
    .createTextFinder(key)
    .matchEntireCell(true)
    .findNext();
  if (!match) throw new Error('В настройках не найден параметр ' + key + '.');
  match.offset(0, 1).setValue(value);
  SpreadsheetApp.flush();
}

function readContracts_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.CONTRACTS);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const range = sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.HEADERS.CONTRACTS.length);
  const values = range.getValues();
  const display = range.getDisplayValues();
  return values.map(function (row, index) {
    const shown = display[index];
    return {
      hasAnyValue: row.some(function (value) { return value !== '' && value !== null; }) ||
        shown.some(function (value) { return String(value || '').trim() !== ''; }),
      rowNumber: index + 2,
      id: shown[0].trim(),
      clientId: shown[1].trim(),
      number: shown[2].trim(),
      date: row[3] || shown[3],
      validFrom: row[4] || shown[4],
      validTo: row[5] || shown[5],
      primary: isTruthy_(row[6]),
      status: shown[7].trim().toUpperCase(),
      paymentDays: shown[8].trim(),
      scanUrl: shown[9].trim(),
      comment: shown[10].trim(),
    };
  }).filter(function (contract) { return contract.hasAnyValue; });
}

function primaryContractsByClient_(spreadsheet) {
  const primary = new Map();
  readContracts_(spreadsheet).forEach(function (contract) {
    if (contract.primary && !primary.has(contract.clientId)) primary.set(contract.clientId, contract);
  });
  return primary;
}

function readClients_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.CLIENTS);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const primaryContracts = primaryContractsByClient_(spreadsheet);
  const range = sheet.getRange(2, 1, sheet.getLastRow() - 1, 14);
  const values = range.getValues();
  const display = range.getDisplayValues();
  return values.map(function (row, index) {
    const shown = display[index];
    const contract = primaryContracts.get(shown[1].trim());
    return {
      active: isTruthy_(row[0]),
      id: shown[1].trim(),
      shortName: shown[2].trim(),
      legalName: shown[3].trim(),
      unp: shown[4].trim(),
      address: shown[5].trim(),
      account: shown[6].trim(),
      bank: shown[7].trim(),
      contractId: contract ? contract.id : '',
      contractNumber: contract ? contract.number : shown[8].trim(),
      contractDate: contract ? contract.date : (row[9] || shown[9]),
      contractValidFrom: contract ? contract.validFrom : '',
      contractValidTo: contract ? contract.validTo : '',
      contractStatus: contract ? contract.status : '',
      paymentDays: contract ? contract.paymentDays : '',
      director: shown[10].trim(),
      chatId: shown[11].trim(),
      topicId: shown[12].trim(),
    };
  }).filter(function (client) { return client.id || client.shortName || client.legalName; });
}

function primaryContractCoverageProblem_(client, documentDate) {
  const label = (client && (client.shortName || client.id)) || 'Клиент';
  if (!client || !client.contractId) return label + ': не выбран основной договор.';
  if (client.contractStatus !== 'ДЕЙСТВУЕТ') return label + ': основной договор не имеет статус ДЕЙСТВУЕТ.';
  const target = parseDate_(documentDate).getTime();
  if (client.contractValidFrom && target < parseDate_(client.contractValidFrom).getTime()) {
    return label + ': основной договор еще не действует на дату документов.';
  }
  if (client.contractValidTo && target > parseDate_(client.contractValidTo).getTime()) {
    return label + ': основной договор уже не действует на дату документов.';
  }
  return '';
}

function readServices_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.SERVICES);
  const grouped = new Map();
  if (!sheet || sheet.getLastRow() < 2) return grouped;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getValues();
  rows.forEach(function (row) {
    const clientId = String(row[0] || '').trim();
    if (!clientId || !row[2]) return;
    const quantity = Number(row[4]);
    const priceCents = Math.round(Number(row[5]) * 100);
    const item = {
      order: Number(row[1]),
      name: String(row[2]).trim(),
      unit: String(row[3] || '').trim(),
      quantity: quantity,
      priceCents: priceCents,
      totalCents: calculateLineCents_(quantity, priceCents),
    };
    if (!grouped.has(clientId)) grouped.set(clientId, []);
    grouped.get(clientId).push(item);
  });
  grouped.forEach(function (items) {
    items.sort(function (a, b) { return a.order - b.order; });
  });
  return grouped;
}

function readDocumentRecords_(sheet) {
  const records = new Map();
  if (sheet.getLastRow() < 2) return records;
  sheet.getRange(2, 1, sheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues().forEach(function (row, index) {
    if (row[0]) records.set(row[0], { rowNumber: index + 2, status: row[7], number: row[4] });
  });
  return records;
}

function maxDocumentNumber_(sheet) {
  if (sheet.getLastRow() < 2) return 0;
  return sheet.getRange(2, 5, sheet.getLastRow() - 1, 1).getValues()
    .reduce(function (max, row) {
      const number = Number(row[0]);
      return Number.isFinite(number) ? Math.max(max, Math.floor(number)) : max;
    }, 0);
}

function reconcileNextNumber_(configured, maxUsed) {
  const candidate = Number(configured);
  const safeConfigured = Number.isInteger(candidate) && candidate > 0 ? candidate : 1;
  return Math.max(safeConfigured, Number(maxUsed || 0) + 1);
}

function shouldSendDocumentRow_(row, errorsOnly) {
  if (row[7] !== BILLING.STATUS.READY) return false;
  if (row[12] === BILLING.TELEGRAM_STATUS.SENT) return false;
  if (row[12] === BILLING.TELEGRAM_STATUS.UNCERTAIN) return false;
  if (!errorsOnly) return true;
  return row[12] === BILLING.TELEGRAM_STATUS.ERROR ||
    row[12] === BILLING.TELEGRAM_STATUS.NOT_CONFIGURED ||
    Boolean(row[16]);
}

function isPersistedMessageId_(value) {
  return Boolean(value) && value !== BILLING.SEND_INTENT && value !== BILLING.REMINDER_INTENT;
}

function telegramFailureStatus_(uncertain, invoiceMessageId, actMessageId) {
  if (uncertain) return BILLING.TELEGRAM_STATUS.UNCERTAIN;
  if (isPersistedMessageId_(invoiceMessageId) || isPersistedMessageId_(actMessageId)) {
    return BILLING.TELEGRAM_STATUS.PARTIAL;
  }
  return BILLING.TELEGRAM_STATUS.ERROR;
}

function telegramError_(message, uncertain, migrateToChatId) {
  const error = new Error(message);
  error.telegramUncertain = Boolean(uncertain);
  if (migrateToChatId) error.telegramMigrateToChatId = String(migrateToChatId);
  return error;
}

function buildDocumentInputFingerprint_(settings, client, items, periodDate, documentDate) {
  return fingerprintObject_({
    seller: {
      name: settings.SELLER_NAME,
      unp: settings.SELLER_UNP,
      address: settings.SELLER_ADDRESS,
      account: settings.SELLER_ACCOUNT,
      bank: settings.SELLER_BANK,
      bic: settings.SELLER_BIC,
      director: settings.DIRECTOR_NAME,
      invoiceTemplateId: settings.INVOICE_TEMPLATE_ID,
      actTemplateId: settings.ACT_TEMPLATE_ID,
      outputFolderId: settings.OUTPUT_FOLDER_ID,
    },
    client: {
      id: client.id,
      shortName: client.shortName,
      legalName: client.legalName,
      unp: client.unp,
      address: client.address,
      account: client.account,
      bank: client.bank,
      contractId: client.contractId,
      contractNumber: client.contractNumber,
      contractDate: formatDocDate_(parseDate_(client.contractDate)),
      contractValidFrom: client.contractValidFrom ? formatDocDate_(parseDate_(client.contractValidFrom)) : '',
      contractValidTo: client.contractValidTo ? formatDocDate_(parseDate_(client.contractValidTo)) : '',
      contractStatus: client.contractStatus || '',
      paymentDays: client.paymentDays,
      director: client.director,
    },
    period: formatDocDate_(periodDate),
    documentDate: formatDocDate_(documentDate),
    items: (items || []).map(function (item) {
      return {
        order: item.order,
        name: item.name,
        unit: item.unit,
        quantity: item.quantity,
        priceCents: item.priceCents,
        totalCents: item.totalCents,
      };
    }),
  });
}

function documentRowFingerprint_(row) {
  return fingerprintObject_(row);
}

function findDocumentRowByKey_(sheet, key, preferredRowNumber) {
  const target = String(key || '').trim();
  if (!target) throw new Error('Не задан неизменяемый ключ строки документа.');
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) throw new Error('Строка документа удалена: ' + target + '.');
  const preferred = Number(preferredRowNumber) || 0;
  if (preferred >= 2 && preferred <= lastRow &&
      String(sheet.getRange(preferred, 1).getDisplayValue() || '').trim() === target) {
    return preferred;
  }
  const keys = sheet.getRange(2, 1, lastRow - 1, 1).getDisplayValues();
  const matches = [];
  keys.forEach(function (row, index) {
    if (String(row[0] || '').trim() === target) matches.push(index + 2);
  });
  if (matches.length !== 1) {
    throw new Error(matches.length
      ? 'Ключ документа продублирован: ' + target + '.'
      : 'Строка документа удалена или ключ изменен: ' + target + '.');
  }
  return matches[0];
}

function readDocumentRowByKey_(sheet, key, preferredRowNumber) {
  const rowNumber = findDocumentRowByKey_(sheet, key, preferredRowNumber);
  return {
    rowNumber: rowNumber,
    values: sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues()[0],
    display: sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).getDisplayValues()[0],
  };
}

function documentDeliveryIdentity_(row) {
  const indexes = [0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 18, 19, 20];
  return fingerprintObject_(indexes.map(function (index) { return row[index]; }));
}

function reminderDeliveryIdentity_(row) {
  const indexes = [0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 12, 13, 14, 15, 18, 19, 20, 22, 27];
  return fingerprintObject_(indexes.map(function (index) { return row[index]; }));
}

function assertDeliveryIdentity_(actual, expected, label) {
  if (String(actual || '') !== String(expected || '')) {
    throw new Error((label || 'Строка документа') + ' изменилась во время отправки. Автоматическая запись результата заблокирована.');
  }
}

function logAcceptedDeliveryWithoutRow_(spreadsheet, operation, key, recipient, messageId, detail) {
  const entry = {
    at: new Date().toISOString(),
    operation: String(operation || 'TELEGRAM_ACCEPTED_STATE_LOST'),
    key: String(key || ''),
    chatId: String(recipient && recipient.chatId || ''),
    topicId: String(recipient && recipient.topicId || ''),
    messageId: String(messageId || 'не получен'),
    detail: cleanError_(detail).slice(0, 1000),
  };
  const message = acceptedDeliveryAuditMessage_(entry);
  try {
    const sheet = ensureSystemLogSheet_(spreadsheet);
    sheet.appendRow([new Date(entry.at), 'ERROR', entry.operation, entry.key, message]);
    SpreadsheetApp.flush();
    return;
  } catch (journalError) {
    // Persist a bounded outbox in Script Properties before relying on Cloud Logging.
    // This path must not call logSystem_ because logSystem_ intentionally swallows failures.
    try {
      const properties = PropertiesService.getScriptProperties();
      let outbox = [];
      try { outbox = JSON.parse(properties.getProperty(BILLING.DELIVERY_AUDIT_OUTBOX_PROPERTY) || '[]'); }
      catch (ignored) { outbox = []; }
      if (!Array.isArray(outbox)) outbox = [];
      outbox.push(entry);
      while (outbox.length > 50 || JSON.stringify(outbox).length > 7500) outbox.shift();
      properties.setProperty(BILLING.DELIVERY_AUDIT_OUTBOX_PROPERTY, JSON.stringify(outbox));
    } catch (outboxError) {
      console.error('TELEGRAM_DELIVERY_AUDIT_OUTBOX_FAILED ' + message + ' storage=' + cleanError_(outboxError));
    }
    console.error('TELEGRAM_DELIVERY_AUDIT_FALLBACK ' + message + ' journal=' + cleanError_(journalError));
  }
}

function acceptedDeliveryAuditMessage_(entry) {
  return 'Telegram принял сообщение; message_id=' + String(entry.messageId || 'не получен') +
    '; chat_id=' + String(entry.chatId || '') +
    (entry.topicId ? ', topic_id=' + String(entry.topicId) : '') + '. ' + String(entry.detail || '');
}

function flushDeliveryAuditOutbox_(spreadsheet) {
  const properties = PropertiesService.getScriptProperties();
  const raw = properties.getProperty(BILLING.DELIVERY_AUDIT_OUTBOX_PROPERTY);
  if (!raw) return 0;
  let outbox;
  try { outbox = JSON.parse(raw); } catch (error) { outbox = []; }
  if (!Array.isArray(outbox) || !outbox.length) {
    properties.deleteProperty(BILLING.DELIVERY_AUDIT_OUTBOX_PROPERTY);
    return 0;
  }
  const sheet = ensureSystemLogSheet_(spreadsheet);
  const rows = outbox.map(function (entry) {
    const at = new Date(entry.at);
    return [isNaN(at.getTime()) ? new Date() : at, 'ERROR', entry.operation, entry.key, acceptedDeliveryAuditMessage_(entry)];
  });
  sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
  SpreadsheetApp.flush();
  properties.deleteProperty(BILLING.DELIVERY_AUDIT_OUTBOX_PROPERTY);
  return rows.length;
}

function tryFlushDeliveryAuditOutbox_(spreadsheet) {
  try { return flushDeliveryAuditOutbox_(spreadsheet); }
  catch (error) {
    console.error('TELEGRAM_DELIVERY_AUDIT_FLUSH_FAILED ' + cleanError_(error));
    return 0;
  }
}

function fingerprintObject_(value) {
  return fingerprintText_(JSON.stringify(value));
}

function fingerprintText_(value) {
  const text = String(value || '');
  let first = 2166136261;
  let second = 2246822519;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    first = Math.imul(first ^ code, 16777619);
    second = Math.imul(second ^ code, 1597334677);
  }
  return (first >>> 0).toString(16).padStart(8, '0') + (second >>> 0).toString(16).padStart(8, '0');
}

function totalItemsCents_(items) {
  return (items || []).reduce(function (sum, item) { return sum + Number(item.totalCents || 0); }, 0);
}

function calculateLineCents_(quantity, priceCents) {
  return Math.round(Number(quantity) * Number(priceCents));
}

function formatDocumentRow_(sheet, rowNumber) {
  if (rowNumber > 2) {
    sheet.getRange(2, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT).copyTo(
      sheet.getRange(rowNumber, 1, 1, BILLING.DOCUMENT_COLUMN_COUNT),
      SpreadsheetApp.CopyPasteType.PASTE_FORMAT,
      false
    );
  }
  sheet.getRange(rowNumber, 6).setNumberFormat('dd.mm.yyyy');
  sheet.getRange(rowNumber, 7).setNumberFormat('#,##0.00');
  sheet.getRange(rowNumber, 16).setNumberFormat('dd.mm.yyyy hh:mm');
  sheet.getRange(rowNumber, 18).setNumberFormat('dd.mm.yyyy hh:mm');
  sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.PAID).setDataValidation(
    SpreadsheetApp.newDataValidation().requireCheckbox().setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.DUE_AT).setNumberFormat('dd.mm.yyyy hh:mm');
  sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.MESSAGE_ID).setNumberFormat('@');
  sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.SENT_AT).setNumberFormat('dd.mm.yyyy hh:mm');
  sheet.getRange(rowNumber, BILLING.REMINDER_COLUMNS.EPOCH).setNumberFormat('@');
}

function readExistingTelegramChats_(sheet) {
  const chats = new Map();
  if (sheet.getLastRow() < 2) return chats;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).getValues();
  rows.forEach(function (row) {
    if (!row[0]) return;
    const chatId = String(row[0]);
    const topicId = row[3] ? String(row[3]) : '';
    chats.set(chatId + '|' + topicId, [chatId, row[1], row[2], topicId, row[4], row[5] || '']);
  });
  return chats;
}

function upsertTelegramChat_(chats, data) {
  chats.set(data.chatId + '|' + data.topicId, [
    data.chatId, data.title, data.type, data.topicId, new Date(), data.note || '',
  ]);
}

function removeTelegramChatsById_(chats, chatId) {
  const target = String(chatId || '');
  Array.from(chats.keys()).forEach(function (key) {
    const row = chats.get(key);
    if (row && String(row[0]) === target) chats.delete(key);
  });
}

function writeTelegramChats_(sheet, chats) {
  const rows = Array.from(chats.values()).sort(function (a, b) {
    return String(a[1]).localeCompare(String(b[1]), 'ru') || String(a[3]).localeCompare(String(b[3]));
  });
  if (sheet.getMaxRows() > 1) sheet.getRange(2, 1, sheet.getMaxRows() - 1, 6).clearContent();
  if (!rows.length) return;
  sheet.getRange(2, 1, rows.length, 6).setValues(rows);
  sheet.getRange(2, 1, rows.length, 4).setNumberFormat('@');
  sheet.getRange(2, 5, rows.length, 1).setNumberFormat('dd.mm.yyyy hh:mm');
}

function applyChatMigration_(spreadsheet, oldId, newId) {
  let changed = 0;
  const clientSheet = spreadsheet.getSheetByName(BILLING.SHEETS.CLIENTS);
  if (clientSheet && clientSheet.getLastRow() >= 2) {
    const range = clientSheet.getRange(2, 12, clientSheet.getLastRow() - 1, 1);
    range.getDisplayValues().forEach(function (row, index) {
      if (String(row[0]) === String(oldId)) {
        range.getCell(index + 1, 1).setValue(String(newId));
        changed += 1;
      }
    });
  }
  const documentSheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (documentSheet && documentSheet.getLastRow() >= 2) {
    const rows = documentSheet.getRange(
      2, 1, documentSheet.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT
    ).getDisplayValues();
    rows.forEach(function (row, index) {
      const reminderStatus = String(row[BILLING.REMINDER_COLUMNS.STATUS - 1] || '');
      const reminderNeedsRecipient = [
        BILLING.REMINDER_STATUS.WAITING,
        BILLING.REMINDER_STATUS.ERROR,
        BILLING.REMINDER_STATUS.UNCERTAIN,
      ].indexOf(reminderStatus) !== -1;
      if (String(row[18]) === String(oldId) &&
          (row[12] !== BILLING.TELEGRAM_STATUS.SENT || reminderNeedsRecipient)) {
        documentSheet.getRange(index + 2, 19).setValue(String(newId));
        changed += 1;
      }
    });
  }
  return changed;
}

function ensureTelegramHeader_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.TELEGRAM);
  if (!sheet) return;
  sheet.getRange(1, 1, 1, BILLING.HEADERS.TELEGRAM.length).setValues([BILLING.HEADERS.TELEGRAM]);
}

function ensureDocumentSchema_(spreadsheet) {
  const sheet = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!sheet) return;
  if (sheet.getMaxColumns() < BILLING.DOCUMENT_COLUMN_COUNT) {
    sheet.insertColumnsAfter(
      sheet.getMaxColumns(),
      BILLING.DOCUMENT_COLUMN_COUNT - sheet.getMaxColumns()
    );
  }
  sheet.getRange(1, 1, 1, BILLING.HEADERS.DOCUMENTS.length).setValues([BILLING.HEADERS.DOCUMENTS]);
}

function ensureSystemLogSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(BILLING.SHEETS.SYSTEM_LOG);
  if (!sheet) sheet = spreadsheet.insertSheet(BILLING.SHEETS.SYSTEM_LOG);
  sheet.getRange(1, 1, 1, BILLING.HEADERS.SYSTEM_LOG.length).setValues([BILLING.HEADERS.SYSTEM_LOG]);
  sheet.setFrozenRows(1);
  sheet.getRange('A:A').setNumberFormat('dd.mm.yyyy hh:mm:ss');
  sheet.getRange('A1:E1').setBackground('#EDF3F7').setFontColor('#183B56').setFontWeight('bold');
  sheet.setColumnWidth(1, 145);
  sheet.setColumnWidth(2, 90);
  sheet.setColumnWidth(3, 150);
  sheet.setColumnWidth(4, 190);
  sheet.setColumnWidth(5, 520);
  return sheet;
}

function ensurePaymentsSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(BILLING.SHEETS.PAYMENTS);
  if (!sheet) sheet = spreadsheet.insertSheet(BILLING.SHEETS.PAYMENTS);
  if (sheet.getMaxColumns() < BILLING.HEADERS.PAYMENTS.length) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), BILLING.HEADERS.PAYMENTS.length - sheet.getMaxColumns());
  }
  sheet.getRange(1, 1, 1, BILLING.HEADERS.PAYMENTS.length).setValues([BILLING.HEADERS.PAYMENTS]);
  return sheet;
}

function refreshPaymentsSheet_(spreadsheet) {
  const sheet = ensurePaymentsSheet_(spreadsheet);
  const documents = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  const desiredRows = [];
  if (documents && documents.getLastRow() >= 2) {
    const values = documents.getRange(2, 1, documents.getLastRow() - 1, BILLING.DOCUMENT_COLUMN_COUNT).getValues();
    values.filter(function (row) { return row[0] && row[7] === BILLING.STATUS.READY; })
      .forEach(function (row) {
        desiredRows.push([
          isTruthy_(row[BILLING.REMINDER_COLUMNS.PAID - 1]),
          row[3], row[4], row[1], row[6], row[15],
          row[BILLING.REMINDER_COLUMNS.STATUS - 1], row[0],
        ]);
      });
  }

  // Never clear or sort existing keyed rows: a user may tap the checkbox before
  // the simple onEdit trigger starts. Stable row positions and an untouched A
  // column on already keyed rows make that edit recoverable.
  const existingByKey = new Map();
  const blankRows = [];
  const lastRow = Math.max(sheet.getLastRow(), 1);
  if (lastRow >= 2) {
    const existing = sheet.getRange(2, 1, lastRow - 1, BILLING.HEADERS.PAYMENTS.length).getValues();
    existing.forEach(function (row, index) {
      const rowNumber = index + 2;
      const key = String(row[7] || '').trim();
      if (!key) {
        blankRows.push(rowNumber);
      } else if (!existingByKey.has(key)) {
        existingByKey.set(key, rowNumber);
      }
    });
  }
  let nextRow = Math.max(lastRow + 1, 2);
  const desiredKeys = new Set();
  desiredRows.forEach(function (row) {
    const key = String(row[7]);
    desiredKeys.add(key);
    let rowNumber = existingByKey.get(key);
    if (rowNumber) {
      // B:H are script-managed. A is intentionally left untouched for an edit
      // that may already be waiting for onEdit while this refresh is running.
      sheet.getRange(rowNumber, 2, 1, 7).setValues([[row[1], row[2], row[3], row[4], row[5], row[6], row[7]]]);
      return;
    }
    rowNumber = blankRows.length ? blankRows.shift() : nextRow++;
    if (rowNumber > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), rowNumber - sheet.getMaxRows());
    // Reset A before assigning the key. A stray checkbox on an unkeyed row must
    // never make a newly displayed document look paid. Once B:H are written,
    // later refreshes leave A untouched so a real keyed edit can be processed.
    sheet.getRange(rowNumber, 1).setValue(row[0]);
    sheet.getRange(rowNumber, 2, 1, 7).setValues([[row[1], row[2], row[3], row[4], row[5], row[6], row[7]]]);
    existingByKey.set(key, rowNumber);
  });
  existingByKey.forEach(function (rowNumber, key) {
    if (!desiredKeys.has(key)) sheet.getRange(rowNumber, 7).setValue('СТРОКА ДОКУМЕНТА НЕ НАЙДЕНА');
  });

  const formatRows = Math.max(sheet.getLastRow() - 1, 1);
  sheet.getRange(2, 1, formatRows, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireCheckbox().setAllowInvalid(false)
      .setHelpText('Отметьте после фактического поступления оплаты.').build()
  );
  sheet.getRange(2, 5, formatRows, 1).setNumberFormat('#,##0.00');
  sheet.getRange(2, 6, formatRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
  sheet.getRange(2, 8, formatRows, 1).setNumberFormat('@');
  sheet.getRange(1, 1, 1, BILLING.HEADERS.PAYMENTS.length)
    .setBackground('#183B56').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.setFrozenRows(1);
  ensureBasicFilter_(sheet, BILLING.HEADERS.PAYMENTS.length);
  sheet.showColumns(1, BILLING.HEADERS.PAYMENTS.length);
  sheet.hideColumns(8, 1);
  sheet.setColumnWidth(1, 90);
  sheet.setColumnWidth(2, 170);
  sheet.setColumnWidth(3, 85);
  sheet.setColumnWidth(4, 95);
  sheet.setColumnWidth(5, 105);
  sheet.setColumnWidth(6, 135);
  sheet.setColumnWidth(7, 155);
  return sheet;
}

function syncPaymentsEdits_(event) {
  const range = event.range;
  const firstColumn = range.getColumn();
  const lastColumn = firstColumn + Math.max(Number(range.getNumColumns ? range.getNumColumns() : 1) || 1, 1) - 1;
  if (firstColumn > 1 || lastColumn < 1) return;
  const payments = range.getSheet();
  const spreadsheet = payments.getParent();
  const documents = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (!documents) throw new Error('Не найден лист «Документы».');
  const firstRow = range.getRow();
  const rowCount = Math.max(Number(range.getNumRows ? range.getNumRows() : 1) || 1, 1);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    restorePaymentCheckboxes_(payments, documents, firstRow, rowCount, 'Изменение не сохранено: автоматизация занята. Повторите отметку.');
    try { spreadsheet.toast('Оплата не сохранена: автоматизация занята. Повторите отметку.', 'Оплаты', 8); } catch (ignored) {}
    return;
  }
  try {
    for (let offset = 0; offset < rowCount; offset += 1) {
      const paymentRow = firstRow + offset;
      if (paymentRow < 2) continue;
      const key = String(payments.getRange(paymentRow, 8).getDisplayValue() || '').trim();
      if (!key) continue;
      const paymentCheckbox = payments.getRange(paymentRow, 1);
      const paid = isTruthy_(paymentCheckbox.getValue());
      let record = readDocumentRowByKey_(documents, key);
      documents.getRange(record.rowNumber, BILLING.REMINDER_COLUMNS.PAID).setValue(paid);
      const reminderStatus = String(record.values[BILLING.REMINDER_COLUMNS.STATUS - 1] || '');
      if (paid && [BILLING.REMINDER_STATUS.WAITING, BILLING.REMINDER_STATUS.ERROR,
        BILLING.REMINDER_STATUS.NOT_CONFIGURED].indexOf(reminderStatus) !== -1) {
        markPaymentReminderPaid_(spreadsheet, documents, record.rowNumber, key);
      } else if (!paid && reminderStatus === BILLING.REMINDER_STATUS.PAID) {
        record = readDocumentRowByKey_(documents, key, record.rowNumber);
        schedulePaymentReminder_(spreadsheet, documents, record.rowNumber, record.values[15], null, key);
      }
      try { paymentCheckbox.setNote(''); } catch (ignored) {}
    }
    SpreadsheetApp.flush();
    refreshPaymentsSheet_(spreadsheet);
  } catch (error) {
    restorePaymentCheckboxes_(payments, documents, firstRow, rowCount, 'Изменение не сохранено: ' + cleanError_(error));
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function restorePaymentCheckboxes_(payments, documents, firstRow, rowCount, note) {
  for (let offset = 0; offset < rowCount; offset += 1) {
    const paymentRow = firstRow + offset;
    if (paymentRow < 2) continue;
    const key = String(payments.getRange(paymentRow, 8).getDisplayValue() || '').trim();
    const checkbox = payments.getRange(paymentRow, 1);
    try {
      const record = readDocumentRowByKey_(documents, key);
      checkbox.setValue(isTruthy_(record.values[BILLING.REMINDER_COLUMNS.PAID - 1]));
    } catch (ignored) {
      checkbox.setValue(false);
    }
    try { checkbox.setNote(String(note || '')); } catch (ignored) {}
  }
  SpreadsheetApp.flush();
}

function syncPaymentsFromDocumentEdits_(event) {
  const documents = event.range.getSheet();
  const spreadsheet = documents.getParent();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    try { spreadsheet.toast('Оплата сохранена в базе; мобильный лист обновится позже.', 'Оплаты', 8); } catch (ignored) {}
    return;
  }
  try {
    const payments = refreshPaymentsSheet_(spreadsheet);
    const paymentRows = payments.getLastRow() >= 2
      ? payments.getRange(2, 8, payments.getLastRow() - 1, 1).getDisplayValues()
      : [];
    const rowByKey = new Map();
    paymentRows.forEach(function (row, index) {
      const key = String(row[0] || '').trim();
      if (key && !rowByKey.has(key)) rowByKey.set(key, index + 2);
    });
    const firstRow = event.range.getRow();
    const rowCount = Math.max(Number(event.range.getNumRows ? event.range.getNumRows() : 1) || 1, 1);
    for (let offset = 0; offset < rowCount; offset += 1) {
      const documentRow = firstRow + offset;
      if (documentRow < 2) continue;
      const key = String(documents.getRange(documentRow, 1).getDisplayValue() || '').trim();
      const paymentRow = rowByKey.get(key);
      if (paymentRow) {
        payments.getRange(paymentRow, 1).setValue(
          isTruthy_(documents.getRange(documentRow, BILLING.REMINDER_COLUMNS.PAID).getValue())
        );
      }
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function logSystem_(spreadsheet, level, operation, key, message) {
  try {
    const sheet = ensureSystemLogSheet_(spreadsheet);
    sheet.appendRow([new Date(), level, operation, key || '', cleanError_(message).slice(0, 5000)]);
  } catch (ignored) {
    // Logging must not replace the original business error.
  }
}

function applyWarningProtections_(spreadsheet) {
  const specs = [
    [BILLING.SHEETS.DOCUMENTS, 'A1:AB1', 'BILLING_MANAGED_DOCUMENT_HEADERS'],
    [BILLING.SHEETS.DOCUMENTS, 'A:A', 'BILLING_MANAGED_DOCUMENT_KEYS'],
    [BILLING.SHEETS.DOCUMENTS, 'S:U', 'BILLING_MANAGED_DOCUMENT_SNAPSHOTS'],
    [BILLING.SHEETS.DOCUMENTS, 'W:AB', 'BILLING_MANAGED_REMINDER_STATE'],
    [BILLING.SHEETS.SETTINGS, 'A:A', 'BILLING_MANAGED_SETTING_KEYS'],
    [BILLING.SHEETS.CLIENTS, 'B:B', 'BILLING_MANAGED_CLIENT_IDS'],
    [BILLING.SHEETS.CLIENTS, 'N:N', 'BILLING_MANAGED_CLIENT_TOTALS'],
    [BILLING.SHEETS.CONTRACTS, 'A:A', 'BILLING_MANAGED_CONTRACT_IDS'],
    [BILLING.SHEETS.SERVICES, 'G:G', 'BILLING_MANAGED_SERVICE_TOTALS'],
    [BILLING.SHEETS.PAYMENTS, 'B:H', 'BILLING_MANAGED_PAYMENT_DETAILS'],
    [BILLING.SHEETS.SYSTEM_LOG, 'A:E', 'BILLING_MANAGED_SYSTEM_LOG'],
  ];
  specs.forEach(function (spec) {
    const sheet = spreadsheet.getSheetByName(spec[0]);
    if (!sheet) return;
    const existing = sheet.getProtections(SpreadsheetApp.ProtectionType.RANGE)
      .filter(function (protection) { return protection.getDescription() === spec[2]; });
    if (existing.length) {
      existing[0].setRange(sheet.getRange(spec[1])).setWarningOnly(true);
      existing.slice(1).forEach(function (protection) { protection.remove(); });
    } else {
      sheet.getRange(spec[1]).protect().setDescription(spec[2]).setWarningOnly(true);
    }
  });
}

function ensureBasicFilter_(sheet, columnCount) {
  if (!sheet) return;
  const width = Math.max(Number(columnCount) || 0, 1);
  const height = Math.max(
    Number(sheet.getMaxRows ? sheet.getMaxRows() : sheet.getLastRow()) || 0,
    2
  );
  const existing = sheet.getFilter();
  const criteria = [];
  if (existing) {
    const existingWidth = existing.getRange().getNumColumns();
    for (let column = 1; column <= Math.min(existingWidth, width); column += 1) {
      const criterion = existing.getColumnFilterCriteria(column);
      if (criterion) criteria.push([column, criterion]);
    }
    existing.remove();
  }
  const filter = sheet.getRange(1, 1, height, width).createFilter();
  criteria.forEach(function (entry) { filter.setColumnFilterCriteria(entry[0], entry[1]); });
}

function formatClientInputRow_(sheet, rowNumber) {
  if (rowNumber < 2) return;
  sheet.getRange(rowNumber, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireCheckbox().setAllowInvalid(false).build()
  );
  [2, 5, 7, 12, 13].forEach(function (column) {
    sheet.getRange(rowNumber, column).setNumberFormat('@');
  });
  sheet.getRange(rowNumber, 10).setNumberFormat('dd.mm.yyyy').setDataValidation(
    SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false)
      .setHelpText('Резервное поле. Основной договор выбирается на листе «Договоры».').build()
  );
  sheet.getRange(rowNumber, 1, 1, 13).setBackground('#FFFFFF').setFontColor('#1E2936');
  sheet.getRange(rowNumber, 14).setBackground('#EDF3F7').setFontColor('#183B56');
  sheet.getRange(rowNumber, 15, 1, 5).setBackground('#FFFFFF').setFontColor('#1E2936');
  sheet.getRange(rowNumber, 19).setNumberFormat('dd.mm.yyyy').setDataValidation(
    SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build()
  );
}

function formatContractInputRow_(spreadsheet, sheet, rowNumber) {
  if (rowNumber < 2) return;
  const clients = spreadsheet.getSheetByName(BILLING.SHEETS.CLIENTS);
  if (clients) {
    sheet.getRange(rowNumber, 2).setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireValueInRange(clients.getRange(2, 2, Math.max(clients.getLastRow() - 1, 1), 1), true)
        .setAllowInvalid(false)
        .setHelpText('Выберите код клиента из справочника.').build()
    );
  }
  [4, 5, 6].forEach(function (column) {
    sheet.getRange(rowNumber, column).setNumberFormat('dd.mm.yyyy').setDataValidation(
      SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build()
    );
  });
  sheet.getRange(rowNumber, 7).setDataValidation(
    SpreadsheetApp.newDataValidation().requireCheckbox().setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, 8).setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['ДЕЙСТВУЕТ', 'ЗАВЕРШЁН', 'ЧЕРНОВИК'], true)
      .setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, 9).setDataValidation(
    SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false)
      .setHelpText('Целое число календарных дней, 0 — оплата сразу.').build()
  );
  sheet.getRange(rowNumber, 1, 1, BILLING.HEADERS.CONTRACTS.length)
    .setBackground('#FFFFFF').setFontColor('#1E2936');
}

function formatServiceInputRow_(spreadsheet, sheet, rowNumber) {
  if (rowNumber < 2) return;
  const clients = spreadsheet.getSheetByName(BILLING.SHEETS.CLIENTS);
  if (clients) {
    sheet.getRange(rowNumber, 1).setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireValueInRange(clients.getRange(2, 2, Math.max(clients.getLastRow() - 1, 1), 1), true)
        .setAllowInvalid(false).build()
    );
  }
  sheet.getRange(rowNumber, 2).setDataValidation(
    SpreadsheetApp.newDataValidation().requireNumberBetween(1, BILLING.MAX_ITEMS)
      .setAllowInvalid(false).setHelpText('Порядок услуги: 1 или 2.').build()
  );
  sheet.getRange(rowNumber, 4).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['шт.', 'мес.', 'усл.'], true)
      .setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, 5).setDataValidation(
    SpreadsheetApp.newDataValidation().requireNumberGreaterThan(0).setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, 6).setDataValidation(
    SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).build()
  );
  sheet.getRange(rowNumber, 6, 1, 2).setNumberFormat('#,##0.00');
  sheet.getRange(rowNumber, 1, 1, 6).setBackground('#FFFFFF').setFontColor('#1E2936');
  sheet.getRange(rowNumber, 7).setBackground('#EDF3F7').setFontColor('#183B56');
}

function applyOperationalFormatting_(spreadsheet) {
  const panel = spreadsheet.getSheetByName(BILLING.SHEETS.PANEL);
  if (panel) {
    ['B4', 'B5'].forEach(function (address) {
      const range = panel.getRange(address);
      try {
        const date = parseDate_(range.getValue() || range.getDisplayValue());
        range.setValue(date).setNumberFormat('dd.mm.yyyy');
      } catch (ignored) {
        // Validation below and validateProject_ will explain an invalid date.
      }
      range.setDataValidation(
        SpreadsheetApp.newDataValidation()
          .requireDate()
          .setAllowInvalid(false)
          .setHelpText('Введите дату в формате ДД.ММ.ГГГГ.')
          .build()
      );
    });
    const autoSend = panel.getRange('B6');
    const checked = isTruthy_(autoSend.getValue());
    autoSend.setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireCheckbox()
        .setAllowInvalid(false)
        .setHelpText('Включите только после проверки chat_id и topic_id.')
        .build()
    ).setValue(checked);
  }

  const company = spreadsheet.getSheetByName(BILLING.SHEETS.COMPANY);
  if (company) {
    company.getRange('B4:B12').setBackground('#FFFFFF').setFontColor('#1E2936');
    company.getRange('B5').setNumberFormat('@');
    company.getRange('B7').setNumberFormat('@');
    company.setFrozenRows(2);
  }

  const clients = spreadsheet.getSheetByName(BILLING.SHEETS.CLIENTS);
  if (clients) {
    const clientRows = Math.max(clients.getLastRow() - 1, 1);
    for (let row = 2; row <= Math.max(clients.getLastRow(), 2); row += 1) {
      formatClientInputRow_(clients, row);
    }
    for (let row = 2; row <= clients.getLastRow(); row += 1) {
      const range = clients.getRange(row, 10);
      const value = range.getValue() || range.getDisplayValue();
      if (!value) continue;
      try { range.setValue(parseDate_(value)).setNumberFormat('dd.mm.yyyy'); } catch (ignored) {}
    }
    clients.getRange(2, 14, clientRows, 1).clearContent();
    clients.getRange('N2').setFormula('=ARRAYFORMULA(IF(B2:B="","",SUMIF(\'Услуги\'!A:A,B2:B,\'Услуги\'!G:G)))');
    clients.setFrozenRows(1);
    const clientColumnCount = Math.max(clients.getLastColumn(), 19);
    ensureBasicFilter_(clients, clientColumnCount);
    clients.showColumns(1, clientColumnCount);
    clients.hideColumns(9, 2);
  }

  const contracts = spreadsheet.getSheetByName(BILLING.SHEETS.CONTRACTS);
  if (contracts) {
    for (let row = 2; row <= Math.max(contracts.getLastRow(), 2); row += 1) {
      formatContractInputRow_(spreadsheet, contracts, row);
    }
    contracts.setFrozenRows(1);
    ensureBasicFilter_(contracts, BILLING.HEADERS.CONTRACTS.length);
  }

  const services = spreadsheet.getSheetByName(BILLING.SHEETS.SERVICES);
  if (services) {
    const serviceRows = Math.max(services.getLastRow() - 1, 1);
    for (let row = 2; row <= Math.max(services.getLastRow(), 2); row += 1) {
      formatServiceInputRow_(spreadsheet, services, row);
    }
    services.getRange(2, 7, serviceRows, 1).clearContent();
    services.getRange('G2').setFormula('=ARRAYFORMULA(IF(A2:A="","",IFERROR(E2:E*F2:F,"")))');
    services.setFrozenRows(1);
    ensureBasicFilter_(services, BILLING.HEADERS.SERVICES.length);
  }

  const documents = spreadsheet.getSheetByName(BILLING.SHEETS.DOCUMENTS);
  if (documents) {
    const documentRows = Math.max(documents.getMaxRows() - 1, 1);
    documents.getRange(2, 6, documentRows, 1).setNumberFormat('dd.mm.yyyy');
    documents.getRange(2, 7, documentRows, 1).setNumberFormat('#,##0.00');
    documents.getRange(2, 16, documentRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
    documents.getRange(2, 18, documentRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
    documents.getRange(2, 19, documentRows, 2).setNumberFormat('@');
    documents.getRange(2, BILLING.REMINDER_COLUMNS.PAID, documentRows, 1).setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireCheckbox()
        .setAllowInvalid(false)
        .setHelpText('Отметьте после получения оплаты, чтобы отменить ожидающее напоминание.')
        .build()
    );
    documents.getRange(2, BILLING.REMINDER_COLUMNS.DUE_AT, documentRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
    documents.getRange(2, BILLING.REMINDER_COLUMNS.MESSAGE_ID, documentRows, 1).setNumberFormat('@');
    documents.getRange(2, BILLING.REMINDER_COLUMNS.SENT_AT, documentRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
    documents.getRange(2, BILLING.REMINDER_COLUMNS.EPOCH, documentRows, 1).setNumberFormat('@');
    documents.setFrozenRows(1);
    ensureBasicFilter_(documents, BILLING.DOCUMENT_COLUMN_COUNT);
    documents.showColumns(1, BILLING.DOCUMENT_COLUMN_COUNT);
    documents.hideColumns(1, 1);
    documents.hideColumns(9, 1);
    documents.hideColumns(11, 1);
    documents.hideColumns(14, 2);
    documents.hideColumns(19, 3);
    documents.hideColumns(25, 4);
  }

  const telegram = spreadsheet.getSheetByName(BILLING.SHEETS.TELEGRAM);
  if (telegram) {
    const telegramRows = Math.max(telegram.getMaxRows() - 1, 1);
    telegram.getRange(2, 1, telegramRows, 4).setNumberFormat('@');
    telegram.getRange(2, 5, telegramRows, 1).setNumberFormat('dd.mm.yyyy hh:mm');
  }

  refreshPaymentsSheet_(spreadsheet);

  if (panel) spreadsheet.setActiveSheet(panel);
  [BILLING.SHEETS.SETTINGS, BILLING.SHEETS.TELEGRAM, BILLING.SHEETS.SYSTEM_LOG].forEach(function (name) {
    const sheet = spreadsheet.getSheetByName(name);
    if (sheet && !sheet.isSheetHidden()) sheet.hideSheet();
  });
}

function getPeriodClientFolder_(rootFolder, periodDate, clientName) {
  const yearFolder = getOrCreateFolder_(rootFolder, String(periodDate.getFullYear()));
  const monthName = periodLabel_(periodDate).replace(/\s+\d{4}\s*г\.$/, '');
  const monthFolder = getOrCreateFolder_(yearFolder, pad2_(periodDate.getMonth() + 1) + ' ' + capitalize_(monthName));
  return getOrCreateFolder_(monthFolder, sanitizeDriveName_(clientName));
}

function getOrCreateFolder_(parent, name) {
  const iterator = parent.getFoldersByName(name);
  return iterator.hasNext() ? iterator.next() : parent.createFolder(name);
}

function getExistingFolder_(parent, name) {
  const iterator = parent.getFoldersByName(name);
  return iterator.hasNext() ? iterator.next() : null;
}

function trashExpectedFilesForRow_(settings, client, periodDate, number, periodKey) {
  try {
    const root = DriveApp.getFolderById(settings.OUTPUT_FOLDER_ID);
    const year = getExistingFolder_(root, String(periodDate.getFullYear()));
    if (!year) return;
    const monthName = periodLabel_(periodDate).replace(/\s+\d{4}\s*г\.$/, '');
    const month = getExistingFolder_(year, pad2_(periodDate.getMonth() + 1) + ' ' + capitalize_(monthName));
    if (!month) return;
    const folder = getExistingFolder_(month, sanitizeDriveName_(client.shortName));
    if (!folder) return;
    const suffix = number + ' - ' + client.shortName + ' - ' + periodKey;
    [
      sanitizeDriveName_('Счет №' + suffix),
      sanitizeDriveName_('Счет №' + suffix) + '.pdf',
      sanitizeDriveName_('Акт №' + suffix),
      sanitizeDriveName_('Акт №' + suffix) + '.pdf',
    ].forEach(function (name) {
      const files = folder.getFilesByName(name);
      while (files.hasNext()) files.next().setTrashed(true);
    });
  } catch (ignored) {
    // Link-based cleanup still runs; a cleanup failure must not hide the original row error.
  }
}

function trashFilesFromDocumentRow_(row) {
  [row[8], row[9], row[10], row[11]].forEach(function (url) {
    if (!url) return;
    try { DriveApp.getFileById(extractDriveId_(url)).setTrashed(true); } catch (ignored) {}
  });
}

function trashFiles_(ids) {
  ids.forEach(function (id) {
    try { DriveApp.getFileById(id).setTrashed(true); } catch (ignored) {}
  });
}

function getTelegramToken_() {
  return PropertiesService.getScriptProperties().getProperty(BILLING.TELEGRAM_TOKEN_PROPERTY) || '';
}

function requireTelegramToken_() {
  const token = getTelegramToken_();
  if (!token) throw new Error('Сначала сохраните токен через меню «Документы» - «Сохранить токен Telegram».');
  return token;
}

function telegramJsonWithToken_(token, method, payload, safeServerRetry) {
  return fetchTelegram_(token, method, payload || {}, {
    safeServerRetry: Boolean(safeServerRetry),
    transportFailureIsUncertain: false,
  });
}

function fetchTelegram_(token, method, payload, options) {
  const maxAttempts = 4;
  let lastError = null;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    let response;
    try {
      response = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
        method: 'post',
        payload: payload,
        muteHttpExceptions: true,
      });
    } catch (error) {
      if (options.transportFailureIsUncertain) {
        throw telegramError_('Сетевой сбой после начала отправки. Проверьте чат перед повтором.', true);
      }
      lastError = new Error('Сетевой сбой Telegram.');
      if (attempt < maxAttempts - 1) {
        Utilities.sleep(Math.pow(2, attempt) * 500);
        continue;
      }
      throw lastError;
    }

    const code = response.getResponseCode();
    let json;
    let invalidJson = false;
    try { json = JSON.parse(response.getContentText()); }
    catch (error) {
      invalidJson = true;
      json = { ok: false, description: 'Некорректный ответ Telegram', error_code: code };
    }
    if (json.ok) return json;

    const retryAfter = json.parameters && Number(json.parameters.retry_after);
    if (code === 429) {
      const retryAfterSeconds = Math.max(retryAfter || 1, 1);
      const maxRateLimitSleepSeconds = options.maxRateLimitSleepSeconds == null
        ? 30
        : Math.max(Number(options.maxRateLimitSleepSeconds) || 0, 0);
      if (attempt < maxAttempts - 1 && retryAfterSeconds <= maxRateLimitSleepSeconds) {
        Utilities.sleep(retryAfterSeconds * 1000);
        continue;
      }
      const rateLimitError = telegramError_(
        'Telegram временно ограничил отправку. Следующая попытка будет не раньше чем через ' + retryAfterSeconds + ' сек.',
        false
      );
      rateLimitError.telegramRateLimited = true;
      rateLimitError.telegramRetryAfterSeconds = retryAfterSeconds;
      throw rateLimitError;
    }
    if (options.safeServerRetry && code >= 500 && attempt < maxAttempts - 1) {
      Utilities.sleep(Math.pow(2, attempt) * 500);
      continue;
    }
    if (options.transportFailureIsUncertain && (code >= 500 || (code >= 200 && code < 300 && invalidJson))) {
      throw telegramError_('Telegram вернул неопределенный ответ после начала отправки. Проверьте чат перед повтором.', true);
    }
    const migrateToChatId = json.parameters && json.parameters.migrate_to_chat_id;
    lastError = telegramError_(
      'Telegram: ' + (json.description || ('HTTP ' + code)),
      false,
      migrateToChatId
    );
    break;
  }
  throw lastError || new Error('Telegram не вернул успешный ответ.');
}

function extractDriveId_(url) {
  const match = String(url || '').match(/[-\w]{25,}/);
  if (!match) throw new Error('Не удалось определить ID файла по ссылке: ' + url);
  return match[0];
}

function parseDate_(value) {
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate(), 12, 0, 0);
  }
  const text = String(value || '').trim();
  let match = text.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/);
  if (match) return checkedDate_(Number(match[3]), Number(match[2]), Number(match[1]), text);
  match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) return checkedDate_(Number(match[1]), Number(match[2]), Number(match[3]), text);
  throw new Error('Не удалось распознать дату: ' + text + '. Используйте формат ДД.ММ.ГГГГ.');
}

function checkedDate_(year, month, day, source) {
  const date = new Date(year, month - 1, day, 12, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new Error('Некорректная дата: ' + source);
  }
  return date;
}

function periodDateFromKey_(key) {
  const match = String(key || '').match(/^(\d{4})-(\d{2})$/);
  if (!match) throw new Error('Некорректный период в журнале: ' + key);
  return checkedDate_(Number(match[1]), Number(match[2]), 1, key);
}

function formatDocDate_(date) {
  return pad2_(date.getDate()) + '.' + pad2_(date.getMonth() + 1) + '.' + date.getFullYear();
}

function periodLabel_(date) {
  const months = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
  return months[date.getMonth()] + ' ' + date.getFullYear() + ' г.';
}

function periodLabelFromKey_(key) {
  return periodLabel_(periodDateFromKey_(key));
}

function formatMoneyCents_(cents) {
  const safe = Math.round(Number(cents || 0));
  const sign = safe < 0 ? '-' : '';
  const absolute = Math.abs(safe);
  const rubles = String(Math.floor(absolute / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return sign + rubles + ',' + pad2_(absolute % 100);
}

function formatQuantity_(value) {
  const number = Number(value || 0);
  return Number.isInteger(number) ? String(number) : String(number).replace('.', ',');
}

function numberToWordsRubles_(amount) {
  const cents = Math.round(Number(amount || 0) * 100);
  if (cents < 0) throw new Error('Отрицательная сумма не поддерживается.');
  const rubles = Math.floor(cents / 100);
  const kopecks = cents % 100;
  const words = integerToWords_(rubles);
  const rubleForm = pluralForm_(rubles, ['белорусский рубль', 'белорусских рубля', 'белорусских рублей']);
  const kopeckForm = pluralForm_(kopecks, ['копейка', 'копейки', 'копеек']);
  return capitalize_(words + ' ' + rubleForm + ' ' + pad2_(kopecks) + ' ' + kopeckForm);
}

function integerToWords_(number) {
  let value = Math.floor(Math.abs(Number(number || 0)));
  if (value === 0) return 'ноль';
  if (value > 999999999999) throw new Error('Сумма слишком велика для записи прописью.');
  const groups = [
    { divisor: 1000000000, forms: ['миллиард', 'миллиарда', 'миллиардов'], feminine: false },
    { divisor: 1000000, forms: ['миллион', 'миллиона', 'миллионов'], feminine: false },
    { divisor: 1000, forms: ['тысяча', 'тысячи', 'тысяч'], feminine: true },
    { divisor: 1, forms: null, feminine: false },
  ];
  const result = [];
  groups.forEach(function (group) {
    const triplet = Math.floor(value / group.divisor);
    value %= group.divisor;
    if (!triplet) return;
    result.push(tripletWords_(triplet, group.feminine));
    if (group.forms) result.push(pluralForm_(triplet, group.forms));
  });
  return result.join(' ').replace(/\s+/g, ' ').trim();
}

function tripletWords_(number, feminine) {
  const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
  const tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
  const teens = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const onesMale = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
  const onesFemale = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
  const result = [hundreds[Math.floor(number / 100)]];
  const rest = number % 100;
  if (rest >= 10 && rest <= 19) result.push(teens[rest - 10]);
  else {
    result.push(tens[Math.floor(rest / 10)]);
    result.push((feminine ? onesFemale : onesMale)[rest % 10]);
  }
  return result.filter(Boolean).join(' ');
}

function pluralForm_(number, forms) {
  const n = Math.abs(Number(number)) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return forms[2];
  if (n1 === 1) return forms[0];
  if (n1 >= 2 && n1 <= 4) return forms[1];
  return forms[2];
}

function emptyItem_() {
  return { name: '', unit: '', quantity: 0, priceCents: 0, totalCents: 0 };
}

function isTruthy_(value) {
  if (value === true || value === 1) return true;
  return ['true', 'да', 'yes', '1'].indexOf(String(value || '').trim().toLowerCase()) !== -1;
}

function sanitizeDriveName_(value) {
  return String(value || '').replace(/[\\/\u0000-\u001f]/g, '-').replace(/\s+/g, ' ').trim();
}

function cleanError_(error) {
  let text = String(error && error.message ? error.message : error);
  let token = '';
  try {
    if (typeof PropertiesService !== 'undefined') token = getTelegramToken_();
  } catch (ignored) {}
  if (token) {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    text = text.replace(new RegExp(escaped, 'g'), '[TELEGRAM_TOKEN]');
  }
  return text
    .replace(/https:\/\/api\.telegram\.org\/bot[^/\s]+/gi, 'https://api.telegram.org/bot[REDACTED]')
    .replace(/\bbot\d{6,12}:[A-Za-z0-9_-]{20,}\b/g, 'bot[REDACTED]')
    .replace(/\b\d{6,12}:[A-Za-z0-9_-]{20,}\b/g, '[TELEGRAM_TOKEN]')
    .replace(/\s+/g, ' ')
    .trim();
}

function pad2_(value) {
  return String(value).padStart(2, '0');
}

function capitalize_(value) {
  const text = String(value || '');
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function uniqueStrings_(values) {
  return Array.from(new Set(values.filter(Boolean)));
}
