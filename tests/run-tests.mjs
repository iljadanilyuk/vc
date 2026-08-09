import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');
const sourcePath = path.join(projectRoot, 'apps_script', 'Code.gs');
const manifestPath = path.join(projectRoot, 'apps_script', 'appsscript.json');
const source = fs.readFileSync(sourcePath, 'utf8');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const testToken = String(123456789) + ':' + 'A'.repeat(35);
const scriptProperties = new Map([['TELEGRAM_BOT_TOKEN', testToken]]);

const context = vm.createContext({
  console,
  Map,
  Set,
  Date,
  Math,
  Number,
  Object,
  String,
  Array,
  Boolean,
  JSON,
  RegExp,
  Error,
  PropertiesService: {
    getScriptProperties() {
      return {
        getProperty(key) { return scriptProperties.get(key) || ''; },
        setProperty(key, value) { scriptProperties.set(key, String(value)); },
        setProperties(values) {
          Object.entries(values).forEach(([key, value]) => scriptProperties.set(key, String(value)));
        },
        deleteProperty(key) { scriptProperties.delete(key); },
      };
    },
  },
});
vm.runInContext(source, context, { filename: sourcePath });

function call(name, ...args) {
  return context[name](...args);
}

function captureError(fn) {
  try {
    fn();
  } catch (error) {
    return error;
  }
  assert.fail('Expected function to throw');
}

function makeRow(generationStatus, telegramStatus, error = '') {
  const row = Array(28).fill('');
  row[7] = generationStatus;
  row[12] = telegramStatus;
  row[16] = error;
  return row;
}

function makeSheetMock(rows, options = {}) {
  const data = [Array(28).fill('')].concat(rows.map((row) => row.slice()));
  const writes = [];
  let setValuesCount = 0;
  let setValueCount = 0;
  return {
    data,
    writes,
    getLastRow() { return data.length; },
    getRange(row, column, numRows = 1, numColumns = 1) {
      const range = {
        getValues() {
          return Array.from({ length: numRows }, (_, rowOffset) =>
            data[row - 1 + rowOffset].slice(column - 1, column - 1 + numColumns)
          );
        },
        getDisplayValues() {
          return range.getValues().map((values) => values.map((value) =>
            value instanceof Date ? value.toISOString() : String(value ?? '')
          ));
        },
        getValue() { return data[row - 1][column - 1]; },
        getDisplayValue() { return String(data[row - 1][column - 1] ?? ''); },
        setValue(value) {
          setValueCount += 1;
          if (options.failSetValueAt === setValueCount) throw new Error('injected setValue failure');
          data[row - 1][column - 1] = value;
          writes.push({ row, column, numRows: 1, numColumns: 1, values: [[value]] });
          return range;
        },
        setValues(values) {
          setValuesCount += 1;
          if (options.failSetValuesAt === setValuesCount) throw new Error('injected setValues failure');
          values.forEach((valuesRow, rowOffset) => valuesRow.forEach((value, columnOffset) => {
            data[row - 1 + rowOffset][column - 1 + columnOffset] = value;
          }));
          writes.push({ row, column, numRows, numColumns, values: values.map((valueRow) => valueRow.slice()) });
          return range;
        },
        clearContent() {
          for (let rowOffset = 0; rowOffset < numRows; rowOffset += 1) {
            for (let columnOffset = 0; columnOffset < numColumns; columnOffset += 1) {
              data[row - 1 + rowOffset][column - 1 + columnOffset] = '';
            }
          }
          return range;
        },
        setNumberFormat() { return range; },
        setDataValidation() { return range; },
      };
      return range;
    },
  };
}

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

test('date parser accepts both supported formats', () => {
  assert.equal(call('formatDocDate_', call('parseDate_', '29.02.2024')), '29.02.2024');
  assert.equal(call('formatDocDate_', call('parseDate_', '2026-08-31')), '31.08.2026');
});

test('date parser rejects impossible dates and period keys', () => {
  assert.throws(() => call('parseDate_', '29.02.2025'), /Некорректная дата/);
  assert.throws(() => call('parseDate_', '31.13.2026'), /Некорректная дата/);
  assert.throws(() => call('periodDateFromKey_', '2026-8'), /Некорректный период/);
});

test('period labels and money formatting are stable', () => {
  assert.equal(call('periodLabel_', call('parseDate_', '01.08.2026')), 'август 2026 г.');
  assert.equal(call('formatMoneyCents_', 123456), '1 234,56');
  assert.equal(call('formatMoneyCents_', 0), '0,00');
  assert.equal(call('formatMoneyCents_', -105), '-1,05');
});

test('money calculations use integer kopecks', () => {
  assert.equal(call('calculateLineCents_', 1.5, 101), 152);
  assert.equal(call('totalItemsCents_', [{ totalCents: 115000 }, { totalCents: 35100 }]), 150100);
});

test('amount in words handles zero, plurals and kopecks', () => {
  assert.equal(call('numberToWordsRubles_', 0), 'Ноль белорусских рублей 00 копеек');
  assert.equal(call('numberToWordsRubles_', 1), 'Один белорусский рубль 00 копеек');
  assert.equal(call('numberToWordsRubles_', 2), 'Два белорусских рубля 00 копеек');
  assert.equal(call('numberToWordsRubles_', 5), 'Пять белорусских рублей 00 копеек');
  assert.equal(call('numberToWordsRubles_', 1101), 'Одна тысяча сто один белорусский рубль 00 копеек');
  assert.equal(
    call('numberToWordsRubles_', 1234.56),
    'Одна тысяча двести тридцать четыре белорусских рубля 56 копеек'
  );
});

test('next number never goes backwards', () => {
  assert.equal(call('reconcileNextNumber_', 301, 305), 306);
  assert.equal(call('reconcileNextNumber_', 400, 305), 400);
  assert.equal(call('reconcileNextNumber_', 'bad', 8), 9);
});

test('single-item generation removes the complete optional service row', () => {
  const rows = [
    '№ | Наименование | Цена',
    '1 | {{ITEM1_NAME}} | {{ITEM1_PRICE}} | {{ITEM1_TOTAL}}',
    '2 | {{ITEM2_NAME}} | {{ITEM2_UNIT}} | {{ITEM2_QTY}} | {{ITEM2_PRICE}} | {{ITEM2_TOTAL}}',
    'Итого | {{TOTAL}}',
  ];
  let removed = '';
  const serviceTable = {
    getNumRows() { return rows.length; },
    getRow(index) { return { getText() { return rows[index]; } }; },
    removeRow(index) { removed = rows.splice(index, 1)[0]; },
  };
  const unrelatedTable = {
    getNumRows() { return 1; },
    getRow() { return { getText() { return 'Реквизиты без маркеров'; } }; },
    removeRow() { assert.fail('must not touch unrelated tables'); },
  };

  call('removeTableRowContaining_', { getTables() { return [unrelatedTable, serviceTable]; } }, '{{ITEM2_NAME}}');

  assert.match(removed, /\{\{ITEM2_NAME\}\}/);
  assert.equal(rows.length, 3);
  assert.doesNotMatch(rows.join('\n'), /\{\{ITEM2_(?:NAME|UNIT|QTY|PRICE|TOTAL)\}\}/);
  assert.match(rows[2], /\{\{TOTAL\}\}/, 'the total row must remain intact');
});

test('Telegram selection blocks sent, unready and uncertain rows', () => {
  const ready = 'ГОТОВО';
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'ОЖИДАЕТ'), false), true);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'ОШИБКА'), true), true);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'НЕ НАСТРОЕН'), true), true);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'ОЖИДАЕТ', 'ошибка'), true), true);
  assert.equal(call('shouldSendDocumentRow_', makeRow('СОЗДАЕТСЯ', 'ОЖИДАЕТ'), false), false);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'ОТПРАВЛЕНО'), false), false);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'НЕОПРЕДЕЛЕННО'), false), false);
  assert.equal(call('shouldSendDocumentRow_', makeRow(ready, 'НЕОПРЕДЕЛЕННО', 'проверьте чат'), true), false);
});

test('Telegram failure states preserve partial delivery and block uncertainty', () => {
  assert.equal(call('telegramFailureStatus_', true, '', ''), 'НЕОПРЕДЕЛЕННО');
  assert.equal(call('telegramFailureStatus_', false, '123', ''), 'ЧАСТИЧНО');
  assert.equal(call('telegramFailureStatus_', false, '123', '456'), 'ЧАСТИЧНО');
  assert.equal(call('telegramFailureStatus_', false, '', ''), 'ОШИБКА');
  assert.equal(call('isPersistedMessageId_', 'ОТПРАВКА НАЧАТА'), false);
  assert.equal(call('isPersistedMessageId_', 'НАПОМИНАНИЕ НАЧАТО'), false);
  assert.equal(call('isPersistedMessageId_', '123'), true);
});

test('payment reminder is due exactly 48 hours after confirmed document delivery', () => {
  const sentAt = new Date('2026-08-01T10:15:30.000Z');
  const dueAt = call('reminderDueAt_', sentAt);
  assert.equal(dueAt.getTime() - sentAt.getTime(), 48 * 60 * 60 * 1000);
});

test('payment reminder eligibility blocks early, paid, incomplete and uncertain rows', () => {
  const row = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  row[4] = '501';
  row[5] = '31.08.2026';
  row[6] = 1234.56;
  row[13] = '101';
  row[14] = '102';
  row[18] = '-100123';
  row[21] = false;
  row[22] = new Date('2026-08-03T10:15:30.000Z');
  row[23] = 'ОЖИДАЕТ';
  row[27] = 'epoch-1';
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-03T10:15:29.999Z'), 'epoch-1'), false);
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-03T10:15:30.000Z'), 'epoch-1'), true);
  row[21] = true;
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-04T00:00:00.000Z'), 'epoch-1'), false);
  row[21] = false;
  row[23] = 'НЕОПРЕДЕЛЕННО';
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-04T00:00:00.000Z'), 'epoch-1'), false);
  row[23] = 'ОЖИДАЕТ';
  row[14] = '';
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-04T00:00:00.000Z'), 'epoch-1'), false);
  row[14] = '102';
  assert.equal(call('shouldProcessPaymentReminderRow_', row, new Date('2026-08-04T00:00:00.000Z'), 'old-epoch'), false);
});

test('payment reminder text uses invoice number, date and amount without markup', () => {
  const row = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  row[4] = '501';
  row[5] = '31.08.2026';
  row[6] = 1234.56;
  assert.equal(
    call('buildPaymentReminderText_', row),
    'Добрый день! Напоминаю про оплату счета №501 от 31.08.2026 на сумму 1 234,56 BYN. Если счет уже оплачен, пожалуйста, не учитывайте это сообщение.'
  );
});

test('Telegram sendMessage preserves topic and classifies uncertain delivery', () => {
  let capturedPayload = null;
  context.Utilities = { sleep() {} };
  context.UrlFetchApp = {
    fetch(url, options) {
      capturedPayload = options.payload;
      return {
        getResponseCode() { return 200; },
        getContentText() { return JSON.stringify({ ok: true, result: { message_id: 777 } }); },
      };
    },
  };
  assert.equal(call('sendTelegramMessage_', { chatId: '-100123', topicId: '42' }, 'hello'), 777);
  assert.equal(capturedPayload.chat_id, '-100123');
  assert.equal(capturedPayload.message_thread_id, '42');

  context.UrlFetchApp.fetch = () => ({
    getResponseCode() { return 503; },
    getContentText() { return JSON.stringify({ ok: false, description: 'unavailable' }); },
  });
  const serverError = captureError(() => call('sendTelegramMessage_', { chatId: '-100123' }, 'hello'));
  assert.equal(serverError.telegramUncertain, true);

  context.UrlFetchApp.fetch = () => ({
    getResponseCode() { return 200; },
    getContentText() { return 'not-json'; },
  });
  const malformedError = captureError(() => call('sendTelegramMessage_', { chatId: '-100123' }, 'hello'));
  assert.equal(malformedError.telegramUncertain, true);
});

test('Telegram migration and long rate limit are definite typed outcomes', () => {
  context.Utilities = { sleep() {} };
  context.UrlFetchApp = {
    fetch() {
      return {
        getResponseCode() { return 400; },
        getContentText() {
          return JSON.stringify({
            ok: false,
            description: 'migrated',
            parameters: { migrate_to_chat_id: -100999 },
          });
        },
      };
    },
  };
  const migration = captureError(() => call('sendTelegramMessage_', { chatId: '-100123' }, 'hello'));
  assert.equal(migration.telegramUncertain, false);
  assert.equal(migration.telegramMigrateToChatId, '-100999');

  context.UrlFetchApp.fetch = () => ({
    getResponseCode() { return 429; },
    getContentText() {
      return JSON.stringify({ ok: false, description: 'too many', parameters: { retry_after: 600 } });
    },
  });
  const rateLimited = captureError(() => call('sendTelegramMessage_', { chatId: '-100123' }, 'hello'));
  assert.equal(rateLimited.telegramRateLimited, true);
  assert.equal(rateLimited.telegramRetryAfterSeconds, 600);
});

test('payment reminder state machine persists intent before send and handles outcomes', () => {
  const makeEligibleRow = () => {
    const row = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
    row[0] = '2026-08|CLIENT';
    row[4] = '501';
    row[5] = '31.08.2026';
    row[6] = 1234.56;
    row[13] = '101';
    row[14] = '102';
    row[18] = '-100123';
    row[21] = false;
    row[22] = new Date('2026-08-03T10:00:00.000Z');
    row[23] = 'ОЖИДАЕТ';
    row[27] = 'epoch-1';
    return row;
  };
  const originalSend = context.sendTelegramMessage_;
  const originalLog = context.logSystem_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  let flushes = 0;
  context.logSystem_ = () => {};
  context.SpreadsheetApp = { flush() { flushes += 1; } };
  try {
    const successSheet = makeSheetMock([makeEligibleRow()]);
    context.sendTelegramMessage_ = () => {
      assert.equal(successSheet.data[1][23], 'НЕОПРЕДЕЛЕННО');
      assert.equal(successSheet.data[1][24], 'НАПОМИНАНИЕ НАЧАТО');
      assert.ok(flushes >= 1);
      return 777;
    };
    assert.equal(
      call('sendPaymentReminderRow_', {}, successSheet, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1'),
      'sent'
    );
    assert.equal(successSheet.data[1][23], 'ОТПРАВЛЕНО');
    assert.equal(successSheet.data[1][24], '777');
    assert.ok(successSheet.data[1][25] instanceof Date);

    const uncertainSheet = makeSheetMock([makeEligibleRow()]);
    context.sendTelegramMessage_ = () => { throw call('telegramError_', 'network', true); };
    assert.equal(
      call('sendPaymentReminderRow_', {}, uncertainSheet, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1'),
      'uncertain'
    );
    assert.equal(uncertainSheet.data[1][23], 'НЕОПРЕДЕЛЕННО');
    assert.equal(uncertainSheet.data[1][24], 'НАПОМИНАНИЕ НАЧАТО');

    const definiteSheet = makeSheetMock([makeEligibleRow()]);
    context.sendTelegramMessage_ = () => { throw new Error('forbidden'); };
    assert.equal(
      call('sendPaymentReminderRow_', {}, definiteSheet, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1'),
      'error'
    );
    assert.equal(definiteSheet.data[1][23], 'ОШИБКА');
    assert.equal(definiteSheet.data[1][24], '');
  } finally {
    context.sendTelegramMessage_ = originalSend;
    context.logSystem_ = originalLog;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('reminder trigger state uses a durable epoch and ignores a foreign trigger UID', () => {
  const savedProperties = new Map(scriptProperties);
  const originalLockService = context.LockService;
  const originalGetSpreadsheet = context.getReminderSpreadsheet_;
  let opened = false;
  try {
    scriptProperties.set('PAYMENT_REMINDERS_ENABLED', 'true');
    scriptProperties.set('PAYMENT_REMINDERS_SPREADSHEET_ID', 'sheet-1');
    scriptProperties.set('PAYMENT_REMINDERS_EPOCH', 'epoch-live');
    scriptProperties.set('PAYMENT_REMINDERS_ENABLED_AT', '1700000000000');
    scriptProperties.set('PAYMENT_REMINDERS_ACTIVE_TRIGGER_UID', 'trigger-live');
    scriptProperties.set('PAYMENT_REMINDERS_HEARTBEAT', '1700000001000');
    const state = call('readReminderTriggerState_');
    assert.equal(state.enabled, true);
    assert.equal(state.epoch, 'epoch-live');
    assert.equal(state.activeTriggerUid, 'trigger-live');
    assert.equal(state.enabledAt, 1700000000000);
    assert.notEqual(call('newReminderEpoch_', 1700000000000, 'a'), call('newReminderEpoch_', 1700000000000, 'b'));

    context.LockService = {
      getScriptLock() { return { tryLock() { return true; }, releaseLock() {} }; },
    };
    context.getReminderSpreadsheet_ = () => { opened = true; throw new Error('must stay inert'); };
    call('processPaymentReminders', { triggerUid: 'foreign-trigger' });
    assert.equal(opened, false);
  } finally {
    scriptProperties.clear();
    savedProperties.forEach((value, key) => scriptProperties.set(key, value));
    if (originalLockService === undefined) delete context.LockService;
    else context.LockService = originalLockService;
    context.getReminderSpreadsheet_ = originalGetSpreadsheet;
  }
});

test('failed spreadsheet open never refreshes the successful reminder heartbeat', () => {
  const savedProperties = new Map(scriptProperties);
  const originalLockService = context.LockService;
  const originalGetSpreadsheet = context.getReminderSpreadsheet_;
  const originalConsole = context.console;
  try {
    scriptProperties.set('PAYMENT_REMINDERS_ENABLED', 'true');
    scriptProperties.set('PAYMENT_REMINDERS_EPOCH', 'epoch-live');
    scriptProperties.set('PAYMENT_REMINDERS_ENABLED_AT', '1700000000000');
    scriptProperties.set('PAYMENT_REMINDERS_ACTIVE_TRIGGER_UID', 'trigger-live');
    scriptProperties.set('PAYMENT_REMINDERS_HEARTBEAT', '1700000001000');
    context.LockService = {
      getScriptLock() { return { tryLock() { return true; }, releaseLock() {} }; },
    };
    context.getReminderSpreadsheet_ = () => { throw new Error('access revoked'); };
    context.console = { ...console, error() {} };
    call('processPaymentReminders', { triggerUid: 'trigger-live' });
    assert.equal(scriptProperties.get('PAYMENT_REMINDERS_HEARTBEAT'), '1700000001000');
  } finally {
    scriptProperties.clear();
    savedProperties.forEach((value, key) => scriptProperties.set(key, value));
    if (originalLockService === undefined) delete context.LockService;
    else context.LockService = originalLockService;
    context.getReminderSpreadsheet_ = originalGetSpreadsheet;
    context.console = originalConsole;
  }
});

test('each full Telegram updates page is durable before the next page is requested', () => {
  const savedProperties = new Map(scriptProperties);
  const originals = {
    SpreadsheetApp: context.SpreadsheetApp,
    LockService: context.LockService,
    requireTelegramToken_: context.requireTelegramToken_,
    ensureSystemLogSheet_: context.ensureSystemLogSheet_,
    ensureTelegramHeader_: context.ensureTelegramHeader_,
    readExistingTelegramChats_: context.readExistingTelegramChats_,
    writeTelegramChats_: context.writeTelegramChats_,
    telegramJsonWithToken_: context.telegramJsonWithToken_,
    logSystem_: context.logSystem_,
  };
  const sheet = {};
  const spreadsheet = { getSheetByName() { return sheet; } };
  const persistedSizes = [];
  let requestCount = 0;
  let flushes = 0;
  try {
    scriptProperties.delete('TELEGRAM_UPDATE_OFFSET');
    context.LockService = { getScriptLock() { return { tryLock() { return true; }, releaseLock() {} }; } };
    context.SpreadsheetApp = {
      getUi() { return { alert() {} }; },
      getActiveSpreadsheet() { return spreadsheet; },
      flush() { flushes += 1; },
    };
    context.requireTelegramToken_ = () => testToken;
    context.ensureSystemLogSheet_ = () => {};
    context.ensureTelegramHeader_ = () => {};
    context.readExistingTelegramChats_ = () => new Map();
    context.writeTelegramChats_ = (_sheet, chats) => persistedSizes.push(chats.size);
    context.logSystem_ = () => {};
    context.telegramJsonWithToken_ = (_token, _method, payload) => {
      requestCount += 1;
      if (requestCount === 1) {
        return {
          result: Array.from({ length: 100 }, (_, index) => ({
            update_id: index,
            message: { chat: { id: -100000 - index, title: 'Group ' + index, type: 'group' } },
          })),
        };
      }
      assert.equal(payload.offset, 100);
      assert.equal(scriptProperties.get('TELEGRAM_UPDATE_OFFSET'), '100');
      assert.equal(persistedSizes.at(-1), 100);
      assert.ok(flushes >= 1);
      throw new Error('injected crash before page two');
    };
    call('refreshTelegramChats');
    assert.equal(requestCount, 2);
    assert.equal(scriptProperties.get('TELEGRAM_UPDATE_OFFSET'), '100');
  } finally {
    scriptProperties.clear();
    savedProperties.forEach((value, key) => scriptProperties.set(key, value));
    Object.entries(originals).forEach(([key, value]) => {
      if (value === undefined) delete context[key]; else context[key] = value;
    });
  }
});

test('reminder reconciliation repairs crash windows and suppresses stale epochs', () => {
  const crashRow = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  crashRow[0] = '2026-08|CRASH';
  crashRow[13] = '101';
  crashRow[14] = '102';
  crashRow[15] = new Date('2026-08-01T10:00:00.000Z');
  crashRow[18] = '-100123';

  const partialTerminal = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  partialTerminal[0] = '2026-08|TERMINAL';
  partialTerminal[23] = 'ОТПРАВЛЕНО';
  partialTerminal[24] = '777';
  partialTerminal[26] = 'old error';
  partialTerminal[27] = 'epoch-live';

  const stale = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  stale[0] = '2026-08|STALE';
  stale[22] = new Date('2026-08-03T10:00:00.000Z');
  stale[23] = 'ОЖИДАЕТ';
  stale[27] = 'epoch-old';

  const interrupted = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  interrupted[0] = '2026-08|INTENT';
  interrupted[23] = 'ОЖИДАЕТ';
  interrupted[24] = 'НАПОМИНАНИЕ НАЧАТО';
  interrupted[27] = 'epoch-live';

  const persistedUncertain = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  persistedUncertain[0] = '2026-08|PERSISTED';
  persistedUncertain[23] = 'НЕОПРЕДЕЛЕННО';
  persistedUncertain[24] = '888';
  persistedUncertain[27] = 'epoch-live';

  const partialSchedule = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  partialSchedule[0] = '2026-08|PARTIAL-SCHEDULE';
  partialSchedule[13] = '201';
  partialSchedule[14] = '202';
  partialSchedule[15] = new Date('2026-08-01T11:00:00.000Z');
  partialSchedule[18] = '-100123';
  partialSchedule[27] = 'epoch-live';

  const sheet = makeSheetMock([crashRow, partialTerminal, stale, interrupted, persistedUncertain, partialSchedule]);
  const spreadsheet = { getSheetByName(name) { return name === 'Документы' ? sheet : null; } };
  const originalSpreadsheetApp = context.SpreadsheetApp;
  const originalUtilities = context.Utilities;
  const originalReadSettings = context.readSettings_;
  const originalLog = context.logSystem_;
  context.SpreadsheetApp = { flush() {} };
  context.Utilities = { formatDate() { return '03.08.2026 10:00'; } };
  context.readSettings_ = () => ({ TIMEZONE: 'Europe/Minsk' });
  context.logSystem_ = () => {};
  try {
    const result = call(
      'reconcilePaymentReminderStates_',
      spreadsheet,
      new Date('2026-08-03T10:00:00.000Z'),
      { enabled: true, epoch: 'epoch-live', enabledAt: new Date('2026-08-01T09:00:00.000Z').getTime() }
    );
    assert.equal(result.changed, 6);
    assert.equal(result.failed, 0);
    assert.equal(sheet.data[1][23], 'ОЖИДАЕТ');
    assert.equal(sheet.data[1][27], 'epoch-live');
    assert.equal(sheet.data[1][22].getTime(), new Date('2026-08-03T10:00:00.000Z').getTime());
    assert.equal(sheet.data[2][23], 'ОТПРАВЛЕНО');
    assert.ok(sheet.data[2][25] instanceof Date);
    assert.equal(sheet.data[2][26], '');
    assert.equal(sheet.data[3][23], 'НЕ НАСТРОЕН');
    assert.equal(sheet.data[3][27], 'epoch-old');
    assert.equal(sheet.data[4][23], 'НЕОПРЕДЕЛЕННО');
    assert.equal(sheet.data[5][23], 'ОТПРАВЛЕНО');
    assert.equal(sheet.data[6][23], 'ОЖИДАЕТ');
    assert.equal(sheet.data[6][27], 'epoch-live');
    assert.ok(sheet.writes.some((write) => write.column === 24 && write.numColumns === 4));
  } finally {
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
    if (originalUtilities === undefined) delete context.Utilities;
    else context.Utilities = originalUtilities;
    context.readSettings_ = originalReadSettings;
    context.logSystem_ = originalLog;
  }
});

test('failure after Telegram acceptance leaves a recoverable reminder state', () => {
  const eligible = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  eligible[0] = '2026-08|FAULT';
  eligible[4] = '501';
  eligible[5] = '31.08.2026';
  eligible[6] = 100;
  eligible[13] = '101';
  eligible[14] = '102';
  eligible[18] = '-100123';
  eligible[22] = new Date('2026-08-03T10:00:00.000Z');
  eligible[23] = 'ОЖИДАЕТ';
  eligible[27] = 'epoch-1';
  const sheet = makeSheetMock([eligible], { failSetValuesAt: 2 });
  const originalSend = context.sendTelegramMessage_;
  const originalLog = context.logSystem_;
  const originalAudit = context.logAcceptedDeliveryWithoutRow_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.sendTelegramMessage_ = () => 777;
  context.logSystem_ = () => {};
  context.logAcceptedDeliveryWithoutRow_ = () => {};
  context.SpreadsheetApp = { flush() {} };
  try {
    const error = captureError(() => call(
      'sendPaymentReminderRow_', {}, sheet, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1'
    ));
    assert.equal(error.telegramUncertain, true);
    assert.equal(sheet.data[1][23], 'НЕОПРЕДЕЛЕННО');
    assert.equal(sheet.data[1][24], 'НАПОМИНАНИЕ НАЧАТО');
  } finally {
    context.sendTelegramMessage_ = originalSend;
    context.logSystem_ = originalLog;
    context.logAcceptedDeliveryWithoutRow_ = originalAudit;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('document delivery follows its immutable key through a manual sort', () => {
  const target = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  target[0] = '2026-08|TARGET';
  target[18] = '-100123';
  const other = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  other[0] = '2026-08|OTHER';
  other[18] = '-100999';
  const sheet = makeSheetMock([target, other]);
  const originalSend = context.sendTelegramDocument_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.SpreadsheetApp = { flush() {} };
  context.sendTelegramDocument_ = () => {
    [sheet.data[1], sheet.data[2]] = [sheet.data[2], sheet.data[1]];
    return 333;
  };
  try {
    const result = call(
      'sendTelegramPartWithIntent_', {}, sheet, 2, target[0], call('documentDeliveryIdentity_', target),
      14, { chatId: '-100123', topicId: '' }, {}, 'caption'
    );
    assert.equal(result.rowNumber, 3);
    assert.equal(sheet.data[2][0], target[0]);
    assert.equal(sheet.data[2][13], '333');
    assert.equal(sheet.data[1][13], '');
  } finally {
    context.sendTelegramDocument_ = originalSend;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('document delivery follows its immutable key through a row insertion', () => {
  const target = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  target[0] = '2026-08|INSERT';
  target[18] = '-100123';
  const inserted = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  inserted[0] = '2026-08|NEW';
  const sheet = makeSheetMock([target]);
  const originalSend = context.sendTelegramDocument_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.SpreadsheetApp = { flush() {} };
  context.sendTelegramDocument_ = () => {
    sheet.data.splice(1, 0, inserted.slice());
    return 334;
  };
  try {
    const result = call(
      'sendTelegramPartWithIntent_', {}, sheet, 2, target[0], call('documentDeliveryIdentity_', target),
      14, { chatId: '-100123', topicId: '' }, {}, 'caption'
    );
    assert.equal(result.rowNumber, 3);
    assert.equal(sheet.data[2][13], '334');
    assert.equal(sheet.data[1][13], '');
  } finally {
    context.sendTelegramDocument_ = originalSend;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('accepted document with a deleted row is audited and never written to another row', () => {
  const target = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  target[0] = '2026-08|DELETE';
  target[18] = '-100123';
  const other = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  other[0] = '2026-08|OTHER';
  const sheet = makeSheetMock([target, other]);
  const originalSend = context.sendTelegramDocument_;
  const originalAudit = context.logAcceptedDeliveryWithoutRow_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  const audit = [];
  context.SpreadsheetApp = { flush() {} };
  context.logAcceptedDeliveryWithoutRow_ = (...args) => audit.push(args);
  context.sendTelegramDocument_ = () => {
    sheet.data.splice(1, 1);
    return 444;
  };
  try {
    const error = captureError(() => call(
      'sendTelegramPartWithIntent_', {}, sheet, 2, target[0], call('documentDeliveryIdentity_', target),
      14, { chatId: '-100123', topicId: '' }, {}, 'caption'
    ));
    assert.equal(error.telegramUncertain, true);
    assert.equal(sheet.data[1][0], other[0]);
    assert.equal(sheet.data[1][13], '');
    assert.ok(audit.some((entry) => entry[1] === 'TELEGRAM_DOCUMENT_ACCEPTED_STATE_LOST' && String(entry[4]) === '444'));
  } finally {
    context.sendTelegramDocument_ = originalSend;
    context.logAcceptedDeliveryWithoutRow_ = originalAudit;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('accepted reminder follows its key after sort and audits deletion', () => {
  const eligible = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  eligible[0] = '2026-08|REMINDER';
  eligible[4] = '501';
  eligible[5] = '31.08.2026';
  eligible[6] = 100;
  eligible[13] = '101';
  eligible[14] = '102';
  eligible[18] = '-100123';
  eligible[22] = new Date('2026-08-03T10:00:00.000Z');
  eligible[23] = 'ОЖИДАЕТ';
  eligible[27] = 'epoch-1';
  const other = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  other[0] = '2026-08|OTHER';
  const originalSend = context.sendTelegramMessage_;
  const originalLog = context.logSystem_;
  const originalAudit = context.logAcceptedDeliveryWithoutRow_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.SpreadsheetApp = { flush() {} };
  context.logSystem_ = () => {};
  try {
    const sorted = makeSheetMock([eligible, other]);
    context.sendTelegramMessage_ = () => {
      [sorted.data[1], sorted.data[2]] = [sorted.data[2], sorted.data[1]];
      return 777;
    };
    assert.equal(call(
      'sendPaymentReminderRow_', {}, sorted, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1', eligible[0]
    ), 'sent');
    assert.equal(sorted.data[2][24], '777');
    assert.equal(sorted.data[1][24], '');

    const deleted = makeSheetMock([eligible, other]);
    const audit = [];
    context.logAcceptedDeliveryWithoutRow_ = (...args) => audit.push(args);
    context.sendTelegramMessage_ = () => {
      deleted.data.splice(1, 1);
      return 888;
    };
    const error = captureError(() => call(
      'sendPaymentReminderRow_', {}, deleted, 2, new Date('2026-08-03T10:00:00.000Z'), 'epoch-1', eligible[0]
    ));
    assert.equal(error.telegramUncertain, true);
    assert.equal(deleted.data[1][24], '');
    assert.ok(audit.some((entry) => entry[1] === 'REMINDER_ACCEPTED_STATE_LOST' && String(entry[4]) === '888'));
  } finally {
    context.sendTelegramMessage_ = originalSend;
    context.logSystem_ = originalLog;
    context.logAcceptedDeliveryWithoutRow_ = originalAudit;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('auto-send failure after row deletion never marks a neighboring document', () => {
  const periodDate = call('parseDate_', '01.08.2026');
  const documentDate = call('parseDate_', '31.08.2026');
  const target = makeRow('СОЗДАЕТСЯ', 'ОЖИДАЕТ');
  target[0] = '2026-08|C1';
  target[1] = '2026-08';
  target[4] = '501';
  target[18] = '-100123';
  target[20] = 'fp';
  const neighbor = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  neighbor[0] = '2026-08|C2';
  const sheet = makeSheetMock([target, neighbor]);
  const spreadsheet = { getSheetByName(name) { return name === 'Документы' ? sheet : null; } };
  const originals = {
    DriveApp: context.DriveApp,
    SpreadsheetApp: context.SpreadsheetApp,
    buildDocumentInputFingerprint_: context.buildDocumentInputFingerprint_,
    getPeriodClientFolder_: context.getPeriodClientFolder_,
    generateDocument_: context.generateDocument_,
    sendDocumentRow_: context.sendDocumentRow_,
    refreshPaymentsSheet_: context.refreshPaymentsSheet_,
    logSystem_: context.logSystem_,
  };
  context.DriveApp = { getFolderById() { return {}; } };
  context.SpreadsheetApp = { flush() {} };
  context.buildDocumentInputFingerprint_ = () => 'fp';
  context.getPeriodClientFolder_ = () => ({});
  let generated = 0;
  context.generateDocument_ = () => ({ docUrl: 'doc-' + (++generated), pdfUrl: 'pdf-' + generated });
  context.sendDocumentRow_ = () => {
    sheet.data.splice(1, 1);
    throw new Error('row removed before Telegram');
  };
  context.refreshPaymentsSheet_ = () => {};
  context.logSystem_ = () => {};
  try {
    const result = call(
      'processReservedRow_', spreadsheet, 2,
      { id: 'C1', shortName: 'Client', contractDate: '01.01.2026', chatId: '-100123' },
      [{ name: 'Service', unit: 'шт.', quantity: 1, priceCents: 10000, totalCents: 10000 }],
      { OUTPUT_FOLDER_ID: 'folder', INVOICE_TEMPLATE_ID: 'invoice', ACT_TEMPLATE_ID: 'act' },
      periodDate, documentDate, true, target[0]
    );
    assert.equal(result.created, true);
    assert.equal(sheet.data[1][0], neighbor[0]);
    assert.equal(sheet.data[1][12], 'ОЖИДАЕТ');
    assert.equal(sheet.data[1][16], '');
  } finally {
    Object.entries(originals).forEach(([key, value]) => {
      if (value === undefined) delete context[key]; else context[key] = value;
    });
  }
});

test('reminder scheduling fallback re-finds a sorted row by key', () => {
  const target = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  target[0] = '2026-08|SCHEDULE';
  target[1] = '2026-08';
  target[3] = 'Client';
  target[4] = '501';
  target[6] = '100.00';
  target[9] = 'https://drive.google.com/file/d/' + 'A'.repeat(25);
  target[11] = 'https://drive.google.com/file/d/' + 'B'.repeat(25);
  target[18] = '-100123';
  target[20] = 'snapshot';
  const neighbor = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  neighbor[0] = '2026-08|NEIGHBOR';
  const sheet = makeSheetMock([target, neighbor]);
  const spreadsheet = { getSheetByName(name) { return name === 'Документы' ? sheet : null; } };
  const originals = {
    DriveApp: context.DriveApp,
    SpreadsheetApp: context.SpreadsheetApp,
    sendTelegramPartWithIntent_: context.sendTelegramPartWithIntent_,
    schedulePaymentReminder_: context.schedulePaymentReminder_,
    readReminderTriggerState_: context.readReminderTriggerState_,
    logSystem_: context.logSystem_,
  };
  context.DriveApp = { getFileById() { return {}; } };
  context.SpreadsheetApp = { flush() {} };
  let sent = 0;
  context.sendTelegramPartWithIntent_ = () => ({ messageId: String(++sent), rowNumber: 2 });
  context.schedulePaymentReminder_ = () => {
    [sheet.data[1], sheet.data[2]] = [sheet.data[2], sheet.data[1]];
    throw new Error('schedule failed');
  };
  context.readReminderTriggerState_ = () => ({ enabled: true, epoch: 'epoch-1' });
  context.logSystem_ = () => {};
  try {
    assert.equal(call('sendDocumentRow_', spreadsheet, sheet, 2, target[0]), true);
    assert.equal(sheet.data[1][0], neighbor[0]);
    assert.equal(sheet.data[1][23], '');
    assert.equal(sheet.data[2][0], target[0]);
    assert.equal(sheet.data[2][23], 'ОШИБКА');
    assert.match(sheet.data[2][26], /schedule failed/);
  } finally {
    Object.entries(originals).forEach(([key, value]) => {
      if (value === undefined) delete context[key]; else context[key] = value;
    });
  }
});

test('document upload persists intent before HTTP and blocks retry when message_id storage fails', () => {
  const row = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  row[0] = '2026-08|DOC';
  row[18] = '-100123';
  const sheet = makeSheetMock([row], { failSetValueAt: 1 });
  const originalSend = context.sendTelegramDocument_;
  const originalAudit = context.logAcceptedDeliveryWithoutRow_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  let flushes = 0;
  context.SpreadsheetApp = { flush() { flushes += 1; } };
  context.logAcceptedDeliveryWithoutRow_ = () => {};
  context.sendTelegramDocument_ = () => {
    assert.equal(sheet.data[1][12], 'НЕОПРЕДЕЛЕННО');
    assert.equal(sheet.data[1][13], 'ОТПРАВКА НАЧАТА');
    assert.ok(flushes >= 1);
    return 333;
  };
  try {
    const error = captureError(() => call(
      'sendTelegramPartWithIntent_', {}, sheet, 2, row[0], call('documentDeliveryIdentity_', row),
      14, { chatId: '-100123', topicId: '' }, {}, 'caption'
    ));
    assert.equal(error.telegramUncertain, true);
    assert.equal(sheet.data[1][12], 'НЕОПРЕДЕЛЕННО');
    assert.equal(sheet.data[1][13], 'ОТПРАВКА НАЧАТА');
  } finally {
    context.sendTelegramDocument_ = originalSend;
    context.logAcceptedDeliveryWithoutRow_ = originalAudit;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('flush failure after accepted document keeps a persisted id under an uncertain status', () => {
  const row = makeRow('ГОТОВО', 'ОЖИДАЕТ');
  row[0] = '2026-08|DOC';
  row[18] = '-100123';
  const sheet = makeSheetMock([row]);
  const originalSend = context.sendTelegramDocument_;
  const originalAudit = context.logAcceptedDeliveryWithoutRow_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  let flushes = 0;
  context.SpreadsheetApp = {
    flush() {
      flushes += 1;
      if (flushes === 2) throw new Error('injected flush failure');
    },
  };
  context.sendTelegramDocument_ = () => 444;
  context.logAcceptedDeliveryWithoutRow_ = () => {};
  try {
    const error = captureError(() => call(
      'sendTelegramPartWithIntent_', {}, sheet, 2, row[0], call('documentDeliveryIdentity_', row),
      14, { chatId: '-100123', topicId: '' }, {}, 'caption'
    ));
    assert.equal(error.telegramUncertain, true);
    assert.equal(sheet.data[1][12], 'НЕОПРЕДЕЛЕННО');
    assert.equal(sheet.data[1][13], '444');
  } finally {
    context.sendTelegramDocument_ = originalSend;
    context.logAcceptedDeliveryWithoutRow_ = originalAudit;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('company inputs override technical settings and primary contract drives invoices', () => {
  const settingsSheet = makeSheetMock([
    ['SELLER_NAME', 'Legacy seller'],
    ['NEXT_NUMBER', '301'],
  ]);
  const companyValues = { B4: 'Friendly seller', B5: '123456789' };
  const companySheet = {
    getRange(address) { return { getDisplayValue() { return companyValues[address] || ''; } }; },
  };
  const clientRow = Array(14).fill('');
  Object.assign(clientRow, { 0: true, 1: 'C1', 2: 'Client', 3: 'Client LLC', 8: 'legacy', 9: '01.01.2020' });
  const clientsSheet = makeSheetMock([clientRow]);
  const contractRow = ['CTR-1', 'C1', '42/26', '15.02.2026', '', '', true, 'ДЕЙСТВУЕТ', 5, '', ''];
  const contractsSheet = makeSheetMock([contractRow]);
  const spreadsheet = {
    getSheetByName(name) {
      return {
        Настройки: settingsSheet,
        Компания: companySheet,
        Клиенты: clientsSheet,
        Договоры: contractsSheet,
      }[name] || null;
    },
  };
  const settings = call('readSettings_', spreadsheet);
  assert.equal(settings.SELLER_NAME, 'Friendly seller');
  assert.equal(settings.SELLER_UNP, '123456789');
  assert.equal(settings.NEXT_NUMBER, '301');
  const [client] = call('readClients_', spreadsheet);
  assert.equal(client.contractId, 'CTR-1');
  assert.equal(client.contractNumber, '42/26');
  assert.equal(call('formatDocDate_', call('parseDate_', client.contractDate)), '15.02.2026');
});

test('an empty visible company field never falls back to a hidden legacy value', () => {
  const settingsSheet = makeSheetMock([['SELLER_NAME', 'Legacy seller']]);
  const companySheet = {
    getRange() { return { getDisplayValue() { return ''; } }; },
  };
  const spreadsheet = {
    getSheetByName(name) { return name === 'Настройки' ? settingsSheet : name === 'Компания' ? companySheet : null; },
  };
  assert.equal(call('readSettings_', spreadsheet).SELLER_NAME, '');
});

test('contract validation rejects two primary contracts for one active client', () => {
  const contractsSheet = makeSheetMock([
    ['CTR-1', 'C1', '1', '01.01.2026', '', '', true, 'ДЕЙСТВУЕТ', 0, '', ''],
    ['CTR-2', 'C1', '2', '02.01.2026', '', '', true, 'ДЕЙСТВУЕТ', 0, '', ''],
  ]);
  const spreadsheet = { getSheetByName(name) { return name === 'Договоры' ? contractsSheet : null; } };
  const errors = [];
  call('validateContracts_', spreadsheet, [{ id: 'C1', active: true }], errors, []);
  assert.ok(errors.some((message) => /несколько основных договоров/.test(message)));
});

test('primary contract must cover the document date and partial rows are validated', () => {
  const clients = [{ id: 'C1', active: true }];
  const validate = (row, date) => {
    const sheet = makeSheetMock([row]);
    const errors = [];
    call('validateContracts_', { getSheetByName() { return sheet; } }, clients, errors, [], call('parseDate_', date));
    return errors;
  };
  const base = ['CTR-1', 'C1', '1', '01.01.2026', '01.08.2026', '31.08.2026', true, 'ДЕЙСТВУЕТ', 0, '', ''];
  assert.ok(validate(base, '31.07.2026').some((message) => /еще не действует/.test(message)));
  assert.ok(validate(base, '01.09.2026').some((message) => /уже не действует/.test(message)));
  assert.equal(validate(base, '01.08.2026').filter((message) => /не действует/.test(message)).length, 0);
  assert.equal(validate(base, '31.08.2026').filter((message) => /не действует/.test(message)).length, 0);
  const partial = Array(11).fill('');
  partial[7] = 'ДЕЙСТВУЕТ';
  const partialContracts = call('readContracts_', { getSheetByName() { return makeSheetMock([partial]); } });
  assert.equal(partialContracts.length, 1);
  assert.ok(validate(partial, '01.08.2026').some((message) => /не заполнен ID договора/.test(message)));

  const retryClient = {
    id: 'C1', shortName: 'Client', contractId: 'CTR-NEW', contractStatus: 'ДЕЙСТВУЕТ',
    contractValidFrom: '01.09.2026', contractValidTo: '',
  };
  assert.match(call('primaryContractCoverageProblem_', retryClient, call('parseDate_', '31.08.2026')), /еще не действует/);
  retryClient.contractValidFrom = '01.08.2026';
  retryClient.contractValidTo = '31.08.2026';
  assert.equal(call('primaryContractCoverageProblem_', retryClient, call('parseDate_', '31.08.2026')), '');
});

test('historical retry ignores the current Panel date and validates every journal row date', () => {
  const inside = makeRow('ОШИБКА', 'ОЖИДАЕТ');
  Object.assign(inside, {
    0: '2026-08|C1', 1: '2026-08', 2: 'C1', 3: 'Client', 4: '501',
    5: '31.08.2026', 6: '100.00', 20: 'old-fingerprint',
  });
  const outside = inside.slice();
  Object.assign(outside, { 0: '2026-09|C1', 1: '2026-09', 4: '502', 5: '01.09.2026' });
  const documents = makeSheetMock([inside, outside]);
  const client = {
    active: true, id: 'C1', shortName: 'Client', legalName: 'Client LLC', unp: '1',
    address: 'Address', account: 'BY00', bank: 'Bank', director: 'Director',
    contractId: 'CTR-1', contractNumber: '1', contractDate: '01.08.2026',
    contractValidFrom: '01.08.2026', contractValidTo: '31.08.2026',
    contractStatus: 'ДЕЙСТВУЕТ', paymentDays: '5', chatId: '', topicId: '',
  };
  const items = [{ order: 1, name: 'Service', unit: 'шт.', quantity: 1, priceCents: 10000, totalCents: 10000 }];
  const settings = {
    SELLER_NAME: 'Seller', SELLER_UNP: '2', SELLER_ADDRESS: 'Seller address',
    SELLER_ACCOUNT: 'BY01', SELLER_BANK: 'Seller bank', SELLER_BIC: 'BIC',
    DIRECTOR_NAME: 'Seller director', INVOICE_TEMPLATE_ID: 'invoice',
    ACT_TEMPLATE_ID: 'act', OUTPUT_FOLDER_ID: 'folder',
  };
  const originals = {
    validateProject_: context.validateProject_, readSettings_: context.readSettings_,
    readClients_: context.readClients_, readServices_: context.readServices_,
  };
  let validationOptions = null;
  try {
    context.validateProject_ = (_spreadsheet, options) => {
      validationOptions = options;
      // Simulate a current Panel date outside this contract. Retry must opt out
      // of that global date and use each historical row below.
      return options.skipPanelDates
        ? { errors: [], warnings: [] }
        : { errors: ['current Panel date is outside contract'], warnings: [] };
    };
    context.readSettings_ = () => settings;
    context.readClients_ = () => [client];
    context.readServices_ = () => new Map([['C1', items]]);
    const result = call('readRetryContext_', {
      getSheetByName(name) { return name === 'Документы' ? documents : null; },
    });
    assert.equal(validationOptions.skipPanelDates, true);
    assert.deepEqual(result.report.errors, []);
    assert.equal(result.entries.length, 2);
    assert.equal(result.entries[0].problem, '', 'historical row inside the contract must be retryable');
    assert.match(result.entries[1].problem, /уже не действует/, 'row outside the contract must remain blocked');
  } finally {
    Object.entries(originals).forEach(([key, value]) => { context[key] = value; });
  }
});

test('disabling reminders cancels only the active epoch and leaves uncertain delivery for manual review', () => {
  const active = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  active[0] = '2026-08|ACTIVE';
  active[22] = new Date();
  active[23] = 'ОЖИДАЕТ';
  active[27] = 'epoch-live';
  const stale = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  stale[0] = '2026-08|STALE';
  stale[22] = new Date();
  stale[23] = 'ОЖИДАЕТ';
  stale[27] = 'epoch-old';
  const uncertain = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  uncertain[0] = '2026-08|UNCERTAIN';
  uncertain[23] = 'НЕОПРЕДЕЛЕННО';
  uncertain[24] = 'НАПОМИНАНИЕ НАЧАТО';
  uncertain[27] = 'epoch-live';
  const sheet = makeSheetMock([active, stale, uncertain]);
  const spreadsheet = { getSheetByName(name) { return name === 'Документы' ? sheet : null; } };
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.SpreadsheetApp = { flush() {} };
  try {
    assert.equal(call('cancelPendingPaymentReminders_', spreadsheet, 'epoch-live'), 1);
    assert.equal(sheet.data[1][23], 'НЕ НАСТРОЕН');
    assert.equal(sheet.data[2][23], 'ОЖИДАЕТ');
    assert.equal(sheet.data[3][23], 'НЕОПРЕДЕЛЕННО');
  } finally {
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('stale document reservation is recoverable without reusing its number', () => {
  const row = makeRow('СОЗДАЕТСЯ', 'ОЖИДАЕТ');
  row[0] = '2026-08|CLIENT';
  row[4] = 501;
  row[17] = new Date(Date.now() - 20 * 60 * 1000);
  const sheet = makeSheetMock([row]);
  const spreadsheet = { getSheetByName() { return sheet; } };
  const originalLog = context.logSystem_;
  context.logSystem_ = () => {};
  try {
    call('recoverStaleOperations_', spreadsheet);
  } finally {
    context.logSystem_ = originalLog;
  }
  assert.equal(sheet.data[1][7], 'ОШИБКА');
  assert.match(sheet.data[1][16], /Повторить ошибки создания/);
  assert.equal(sheet.data[1][4], 501);
});

test('PDF page counter accepts one page and detects overflow', () => {
  assert.equal(call('countPdfPagesFromText_', '%PDF-1.7\n<</Type /Pages /Kids[] /Count 1>>'), 1);
  assert.equal(call('countPdfPagesFromText_', '%PDF-1.7\n<</Type/Pages\n/Count 2>>'), 2);
  assert.equal(call('countPdfPagesFromText_', '%PDF-1.7\n<</Type /Page>><</Type/Page>>'), 2);
  assert.equal(call('countPdfPagesFromText_', '%PDF-1.7\n<</Type /Pages /Count 1>><</Type /ObjStm>>'), 0);
  assert.equal(call('countPdfPagesFromText_', '%PDF-1.7\n<</Type /Pages /Count 2>><</Type /Page>>'), 0);
  assert.equal(call('countPdfPagesFromText_', 'not a pdf'), 0);
});

test('data fingerprint changes with document inputs but is deterministic', () => {
  const settings = {
    SELLER_NAME: 'Seller', SELLER_UNP: '1', SELLER_ADDRESS: 'Address',
    SELLER_ACCOUNT: 'BY00', SELLER_BANK: 'Bank', SELLER_BIC: 'BIC',
    DIRECTOR_NAME: 'Director', INVOICE_TEMPLATE_ID: 'invoice',
    ACT_TEMPLATE_ID: 'act', OUTPUT_FOLDER_ID: 'folder',
  };
  const client = {
    id: 'C1', shortName: 'Client', legalName: 'Client LLC', unp: '2',
    address: 'Client address', account: 'BY01', bank: 'Client bank',
    contractNumber: '10', contractDate: '01.01.2026', director: 'Client director',
  };
  const items = [{ order: 1, name: 'Service', unit: 'шт.', quantity: 1, priceCents: 10000, totalCents: 10000 }];
  const period = call('parseDate_', '01.08.2026');
  const documentDate = call('parseDate_', '31.08.2026');
  const first = call('buildDocumentInputFingerprint_', settings, client, items, period, documentDate);
  const second = call('buildDocumentInputFingerprint_', settings, client, items, period, documentDate);
  const changed = call(
    'buildDocumentInputFingerprint_', settings, client,
    [{ ...items[0], priceCents: 10001, totalCents: 10001 }], period, documentDate
  );
  assert.equal(first, second);
  assert.notEqual(first, changed);
  assert.match(first, /^[0-9a-f]{16}$/);
});

test('Drive IDs, names and replacement escaping are defensive', () => {
  const fakeDriveId = '1' + 'AbCdEfGhIjKlMnOpQrStUvWxYz'.repeat(2).slice(0, 32);
  assert.equal(
    call('extractDriveId_', 'https://drive.google.com/file/d/' + fakeDriveId + '/edit'),
    fakeDriveId
  );
  assert.throws(() => call('extractDriveId_', 'https://example.com/no-id'), /Не удалось определить ID/);
  assert.equal(call('sanitizeDriveName_', ' Клиент/отдел\\август '), 'Клиент-отдел-август');
  assert.equal(call('escapeReplacementText_', 'A$1\\B'), 'A\\$1\\\\B');
});

test('error cleaning removes Telegram credentials and bot URLs', () => {
  const cleaned = call(
    'cleanError_',
    new Error('Request to https://api.telegram.org/bot' + testToken + '/sendDocument failed; token ' + testToken)
  );
  assert.doesNotMatch(cleaned, new RegExp(testToken));
  assert.match(cleaned, /bot\[REDACTED\]/);
  assert.match(cleaned, /\[TELEGRAM_TOKEN\]/);
});

test('accepted Telegram delivery survives a journal failure in a durable outbox', () => {
  const savedProperties = new Map(scriptProperties);
  const originalEnsureLog = context.ensureSystemLogSheet_;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  const originalConsole = context.console;
  const cloudErrors = [];
  try {
    scriptProperties.delete('TELEGRAM_DELIVERY_AUDIT_OUTBOX');
    context.ensureSystemLogSheet_ = () => ({ appendRow() { throw new Error('journal unavailable'); } });
    context.SpreadsheetApp = { flush() {} };
    context.console = { ...console, error(message) { cloudErrors.push(String(message)); } };
    call(
      'logAcceptedDeliveryWithoutRow_', {}, 'REMINDER_ACCEPTED_STATE_LOST', '2026-08|C1',
      { chatId: '-100123', topicId: '42' }, 999, 'row deleted'
    );
    const outbox = JSON.parse(scriptProperties.get('TELEGRAM_DELIVERY_AUDIT_OUTBOX'));
    assert.equal(outbox.length, 1);
    assert.equal(outbox[0].messageId, '999');
    assert.equal(outbox[0].key, '2026-08|C1');
    assert.ok(cloudErrors.some((message) => /999/.test(message) && /journal unavailable/.test(message)));

    const restoredRows = [];
    context.ensureSystemLogSheet_ = () => ({
      getLastRow() { return 1; },
      getRange() { return { setValues(rows) { restoredRows.push(...rows); } }; },
    });
    assert.equal(call('flushDeliveryAuditOutbox_', {}), 1);
    assert.equal(restoredRows[0][2], 'REMINDER_ACCEPTED_STATE_LOST');
    assert.match(restoredRows[0][4], /message_id=999/);
    assert.equal(scriptProperties.has('TELEGRAM_DELIVERY_AUDIT_OUTBOX'), false);
  } finally {
    scriptProperties.clear();
    savedProperties.forEach((value, key) => scriptProperties.set(key, value));
    context.ensureSystemLogSheet_ = originalEnsureLog;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
    context.console = originalConsole;
  }
});

test('delivery audit outbox is drained only while the global ScriptLock is held', () => {
  const sections = [
    ['function setupProject()', 'function saveTelegramToken()'],
    ['function processPaymentReminders(event)', 'function currentUserReminderTriggers_()'],
    ['function refreshTelegramChats()', 'function createMonthlyDocuments()'],
    ['function createMonthlyDocuments()', 'function retryGenerationErrors()'],
    ['function retryGenerationErrors()', 'function sendReadyDocuments()'],
    ['function sendDocumentRows_(errorsOnly)', 'function allowUncertainTelegramRetry()'],
  ];
  let calls = 0;
  sections.forEach(([startName, endName]) => {
    const section = source.slice(source.indexOf(startName), source.indexOf(endName));
    const acquired = section.indexOf('.tryLock(');
    const drain = section.indexOf('tryFlushDeliveryAuditOutbox_(');
    assert.ok(acquired >= 0, `${startName} must acquire ScriptLock`);
    assert.ok(drain > acquired, `${startName} must drain the outbox only after ScriptLock`);
    calls += (section.match(/tryFlushDeliveryAuditOutbox_\(/g) || []).length;
  });
  assert.equal(calls, 6);
});

test('manifest contains the exact required OAuth scopes', () => {
  assert.deepEqual(new Set(manifest.oauthScopes), new Set([
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/documents',
    'https://www.googleapis.com/auth/script.external_request',
    'https://www.googleapis.com/auth/script.container.ui',
    'https://www.googleapis.com/auth/script.scriptapp',
  ]));
  assert.equal(manifest.runtimeVersion, 'V8');
  assert.equal(manifest.timeZone, 'Europe/Minsk');
});

test('source has no embedded Telegram token and keeps the safety gates', () => {
  assert.doesNotMatch(source, /\b\d{8,}:[A-Za-z0-9_-]{20,}\b/);
  assert.match(source, /PropertiesService\.getScriptProperties\(\)/);
  assert.match(source, /ui\.alert\([\s\S]*ButtonSet\.YES_NO/);
  assert.match(source, /remaining\.length/);
  assert.match(source, /PDF_EXPORT_DELAYS_MS/);
  assert.match(source, /BILLING\.TELEGRAM_STATUS\.UNCERTAIN/);
  assert.match(source, /countPdfPages_\(blob\)/);
  assert.match(source, /pageCount === 1/);
  assert.match(source, /properties\.deleteProperty\(BILLING\.TELEGRAM_OFFSET_PROPERTY\)/);
  assert.match(source, /Telegram chat_id.*Telegram topic_id.*Снимок данных.*Оплачен.*Напомнить после.*Напоминание отправлено.*Ошибка напоминания.*Эпоха напоминаний/s);
  assert.match(source, /REMINDER_INTENT/);
  assert.match(source, /COMPANY: 'Компания'/);
  assert.match(source, /CONTRACTS: 'Договоры'/);
  assert.match(source, /ScriptApp\.newTrigger\(BILLING\.REMINDER_TRIGGER_HANDLER\)/);
  assert.match(source, /SpreadsheetApp\.flush\(\)[\s\S]*sendTelegramMessage_/);
  const triggerSection = source.slice(
    source.indexOf('function processPaymentReminders(event)'),
    source.indexOf('function refreshTelegramChats()')
  );
  assert.doesNotMatch(triggerSection, /getUi\(|ui\.alert|ui\.prompt/);
});

test('source orders durable writes before Telegram offset and isolates auto-send from generation rollback', () => {
  const refreshSection = source.slice(
    source.indexOf('function refreshTelegramChats()'),
    source.indexOf('function createMonthlyDocuments()')
  );
  const chatsWrite = refreshSection.indexOf('writeTelegramChats_(sheet, chats)');
  const flush = refreshSection.indexOf('SpreadsheetApp.flush()', chatsWrite);
  const offsetWrite = refreshSection.indexOf('properties.setProperty(BILLING.TELEGRAM_OFFSET_PROPERTY', flush);
  assert.ok(chatsWrite >= 0 && flush > chatsWrite && offsetWrite > flush);

  const generationSection = source.slice(
    source.indexOf('function processReservedRow_('),
    source.indexOf('function reserveDocumentRow_(')
  );
  const generationCatch = generationSection.indexOf('trashFiles_(createdFileIds)');
  const generationFailureReturn = generationSection.indexOf('return { created: false', generationCatch);
  const autoSend = generationSection.indexOf('if (autoSend', generationFailureReturn);
  assert.ok(generationCatch >= 0 && generationFailureReturn > generationCatch && autoSend > generationFailureReturn);
});

test('multi-row edits format every inserted row and existing filters expand safely', () => {
  const originalClientFormatter = context.formatClientInputRow_;
  const formatted = [];
  const clientsSheet = { getName() { return 'Клиенты'; } };
  context.formatClientInputRow_ = (_sheet, rowNumber) => formatted.push(rowNumber);
  try {
    call('onEdit', {
      range: {
        getRow() { return 5; },
        getNumRows() { return 3; },
        getColumn() { return 1; },
        getNumColumns() { return 1; },
        getSheet() { return clientsSheet; },
      },
    });
    assert.deepEqual(formatted, [5, 6, 7]);
  } finally {
    context.formatClientInputRow_ = originalClientFormatter;
  }

  const criterion = { id: 'saved' };
  let removed = false;
  let createdRange = null;
  const restored = [];
  const existingFilter = {
    getRange() { return { getNumColumns() { return 14; } }; },
    getColumnFilterCriteria(column) { return column === 2 ? criterion : null; },
    remove() { removed = true; },
  };
  const sheet = {
    getFilter() { return existingFilter; },
    getMaxRows() { return 100; },
    getLastRow() { return 6; },
    getRange(row, column, numRows, numColumns) {
      createdRange = [row, column, numRows, numColumns];
      return {
        createFilter() {
          return { setColumnFilterCriteria(col, value) { restored.push([col, value]); } };
        },
      };
    },
  };
  call('ensureBasicFilter_', sheet, 19);
  assert.equal(removed, true);
  assert.deepEqual(createdRange, [1, 1, 100, 19]);
  assert.deepEqual(restored, [[2, criterion]]);
});

test('mobile payment checkbox synchronizes by immutable document key', () => {
  const row = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  row[0] = '2026-08|PAID';
  row[21] = false;
  row[22] = new Date('2026-08-03T10:00:00.000Z');
  row[23] = 'ОЖИДАЕТ';
  row[27] = 'epoch-1';
  const documents = makeSheetMock([row]);
  const originalSpreadsheetApp = context.SpreadsheetApp;
  const originalLockService = context.LockService;
  const originalRefresh = context.refreshPaymentsSheet_;
  const originalLog = context.logSystem_;
  const spreadsheet = { getSheetByName(name) { return name === 'Документы' ? documents : null; } };
  const payments = {
    getParent() { return spreadsheet; },
    getRange(paymentRow, column) {
      return {
        getDisplayValue() { return paymentRow === 2 && column === 8 ? row[0] : ''; },
        getValue() { return paymentRow === 2 && column === 1; },
      };
    },
  };
  context.SpreadsheetApp = { flush() {} };
  context.LockService = { getScriptLock() { return { tryLock() { return true; }, releaseLock() {} }; } };
  context.refreshPaymentsSheet_ = () => {};
  context.logSystem_ = () => {};
  try {
    call('syncPaymentsEdits_', {
      range: {
        getColumn() { return 1; }, getNumColumns() { return 1; }, getRow() { return 2; },
        getNumRows() { return 1; }, getSheet() { return payments; },
      },
    });
    assert.equal(documents.data[1][21], true);
    assert.equal(documents.data[1][22], '');
    assert.equal(documents.data[1][23], 'ОТМЕНЕНО ОПЛАТОЙ');
  } finally {
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
    if (originalLockService === undefined) delete context.LockService;
    else context.LockService = originalLockService;
    context.refreshPaymentsSheet_ = originalRefresh;
    context.logSystem_ = originalLog;
  }
});

test('busy mobile synchronization restores the checkbox instead of showing a false success', () => {
  const row = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  row[0] = '2026-08|BUSY';
  row[21] = false;
  const documents = makeSheetMock([row]);
  let paymentValue = true;
  let note = '';
  let toasted = false;
  const spreadsheet = {
    getSheetByName(name) { return name === 'Документы' ? documents : null; },
    toast() { toasted = true; },
  };
  const payments = {
    getParent() { return spreadsheet; },
    getRange(paymentRow, column) {
      return {
        getDisplayValue() { return paymentRow === 2 && column === 8 ? row[0] : ''; },
        getValue() { return paymentValue; },
        setValue(value) { paymentValue = value; },
        setNote(value) { note = value; },
      };
    },
  };
  const originalLockService = context.LockService;
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.LockService = { getScriptLock() { return { tryLock() { return false; }, releaseLock() {} }; } };
  context.SpreadsheetApp = { flush() {} };
  try {
    call('syncPaymentsEdits_', {
      range: {
        getColumn() { return 1; }, getNumColumns() { return 1; }, getRow() { return 2; },
        getNumRows() { return 1; }, getSheet() { return payments; },
      },
    });
    assert.equal(paymentValue, false);
    assert.equal(documents.data[1][21], false);
    assert.match(note, /не сохранено/i);
    assert.equal(toasted, true);
  } finally {
    if (originalLockService === undefined) delete context.LockService;
    else context.LockService = originalLockService;
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('payment refresh performs keyed upserts without clearing, sorting or overwriting a pending checkbox', () => {
  const existingDocument = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  existingDocument[0] = '2026-08|EXISTING';
  existingDocument[3] = 'Updated client';
  existingDocument[4] = '501';
  existingDocument[6] = 100;
  existingDocument[21] = false;
  existingDocument[23] = 'ОЖИДАЕТ';
  const newDocument = makeRow('ГОТОВО', 'ОТПРАВЛЕНО');
  newDocument[0] = '2026-08|NEW';
  newDocument[3] = 'New client';
  newDocument[4] = '502';
  newDocument[6] = 200;
  newDocument[21] = false;
  newDocument[23] = 'ОЖИДАЕТ';
  const documents = makeSheetMock([existingDocument, newDocument]);
  const paymentData = [
    ['Оплачен', 'Клиент', 'Счёт №', 'Период', 'Сумма, BYN', 'Отправлен', 'Напоминание', 'Ключ'],
    [true, 'Old client', '501', '2026-08', 100, '', 'ОЖИДАЕТ', existingDocument[0]],
    [true, '', '', '', '', '', '', ''],
  ];
  let filter = null;
  const paymentSheet = {
    getMaxColumns() { return 8; },
    getMaxRows() { return 20; },
    getLastRow() { return paymentData.length; },
    insertRowsAfter(_row, count) { for (let i = 0; i < count; i += 1) paymentData.push(Array(8).fill('')); },
    getFilter() { return filter; },
    getRange(row, column, numRows = 1, numColumns = 1) {
      const range = {
        getValues() {
          return Array.from({ length: numRows }, (_, r) =>
            paymentData[row - 1 + r].slice(column - 1, column - 1 + numColumns)
          );
        },
        getDisplayValues() { return range.getValues().map((values) => values.map((value) => String(value ?? ''))); },
        getValue() { return paymentData[row - 1][column - 1]; },
        getDisplayValue() { return String(paymentData[row - 1][column - 1] ?? ''); },
        setValue(value) { paymentData[row - 1][column - 1] = value; return range; },
        setValues(values) {
          values.forEach((valueRow, r) => valueRow.forEach((value, c) => {
            while (!paymentData[row - 1 + r]) paymentData.push(Array(8).fill(''));
            paymentData[row - 1 + r][column - 1 + c] = value;
          }));
          return range;
        },
        setDataValidation() { return range; }, setNumberFormat() { return range; },
        setBackground() { return range; }, setFontColor() { return range; }, setFontWeight() { return range; },
        createFilter() {
          filter = {
            getRange() { return { getNumColumns() { return 8; } }; },
            getColumnFilterCriteria() { return null; }, remove() { filter = null; }, setColumnFilterCriteria() {},
          };
          return filter;
        },
      };
      return range;
    },
    setFrozenRows() {}, showColumns() {}, hideColumns() {}, setColumnWidth() {},
  };
  const spreadsheet = {
    getSheetByName(name) { return name === 'Документы' ? documents : name === 'Оплаты' ? paymentSheet : null; },
  };
  const originalSpreadsheetApp = context.SpreadsheetApp;
  context.SpreadsheetApp = {
    newDataValidation() {
      return { requireCheckbox() { return this; }, setAllowInvalid() { return this; }, setHelpText() { return this; }, build() { return {}; } };
    },
  };
  try {
    call('refreshPaymentsSheet_', spreadsheet);
    assert.equal(paymentData[1][0], true, 'pending mobile edit must survive refresh');
    assert.equal(paymentData[1][1], 'Updated client');
    assert.equal(paymentData[1][7], existingDocument[0]);
    assert.equal(paymentData[2][0], false, 'a stray checkbox on an unkeyed row must be reset from Documents');
    assert.equal(paymentData[2][1], 'New client');
    assert.equal(paymentData[2][7], newDocument[0]);
    const refreshSection = source.slice(source.indexOf('function refreshPaymentsSheet_('), source.indexOf('function syncPaymentsEdits_('));
    assert.doesNotMatch(refreshSection, /\.clearContent\(|\.sort\(/);
  } finally {
    if (originalSpreadsheetApp === undefined) delete context.SpreadsheetApp;
    else context.SpreadsheetApp = originalSpreadsheetApp;
  }
});

test('confirmation happens before the durable lock in every mutating flow', () => {
  for (const [startName, endName, confirmationMarker = 'Button.YES'] of [
    ['function enablePaymentReminders()', 'function disablePaymentReminders()'],
    ['function disablePaymentReminders()', 'function allowPaymentReminderRetry()'],
    ['function allowPaymentReminderRetry()', 'function confirmPaymentReminderDelivery()'],
    ['function confirmPaymentReminderDelivery()', 'function processPaymentReminders(event)'],
    ['function createMonthlyDocuments()', 'function retryGenerationErrors()'],
    ['function retryGenerationErrors()', 'function sendReadyDocuments()'],
    ['function sendDocumentRows_(errorsOnly)', 'function allowUncertainTelegramRetry()'],
    ['function allowUncertainTelegramRetry()', 'function confirmTelegramDocumentDelivery()'],
    ['function confirmTelegramDocumentDelivery()', 'function recoverStaleOperationsWithLock_()', 'Button.OK'],
  ]) {
    const section = source.slice(source.indexOf(startName), source.indexOf(endName));
    const confirmation = section.indexOf(confirmationMarker);
    const durableLock = section.indexOf('const lock = LockService.getScriptLock()', confirmation);
    assert.ok(confirmation >= 0, `${startName} must confirm`);
    assert.ok(durableLock > confirmation, `${startName} must acquire its durable lock after confirmation`);
  }
});

let passed = 0;
for (const entry of tests) {
  try {
    await entry.fn();
    passed += 1;
    console.log(`ok ${passed} - ${entry.name}`);
  } catch (error) {
    console.error(`not ok - ${entry.name}`);
    throw error;
  }
}

console.log(`\n${passed}/${tests.length} tests passed`);
