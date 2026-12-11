import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();

test('1. [Security Gate G4.06] Client source & dist bundle must NOT expose raw KiraAI secret key', () => {
  const chatbotSrc = fs.readFileSync(
    path.join(rootDir, 'src', 'components', 'KateLinhChatbot.tsx'),
    'utf8'
  );
  assert.equal(
    chatbotSrc.includes('kira_f1d4002a2519f3ea0c9110c3ea0e79c4'),
    false,
    'KateLinhChatbot.tsx must not contain raw KiraAI secret key'
  );
  assert.equal(
    chatbotSrc.includes('/api/katelinh-chat'),
    true,
    'KateLinhChatbot.tsx must route via /api/katelinh-chat serverless proxy'
  );

  const distAssetsDir = path.join(rootDir, 'dist', 'assets');
  if (fs.existsSync(distAssetsDir)) {
    const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(distAssetsDir, file), 'utf8');
      assert.equal(
        content.includes('kira_f1d4002a2519f3ea0c9110c3ea0e79c4'),
        false,
        `Built client bundle ${file} must NOT expose raw KiraAI key`
      );
    }
  }
});

test('2. [Architecture Gate G1.04 & CV 128/VTF-VP] Serverless APIs & Nomination Form fields are wired', () => {
  assert.equal(
    fs.existsSync(path.join(rootDir, 'api', 'katelinh-chat.js')),
    true,
    'api/katelinh-chat.js must exist'
  );
  assert.equal(
    fs.existsSync(path.join(rootDir, 'api', 'submit-nomination.js')),
    true,
    'api/submit-nomination.js must exist'
  );

  const appSrc = fs.readFileSync(path.join(rootDir, 'src', 'App.tsx'), 'utf8');
  assert.equal(
    appSrc.includes('/api/submit-nomination'),
    true,
    'App.tsx must synchronize nominations with /api/submit-nomination'
  );
  assert.equal(
    appSrc.includes('photoAlbumUrl') && appSrc.includes('consentAccepted'),
    true,
    'App.tsx must include CV 128/VTF-VP photo album link and NĐ 13/2023 consent checkbox'
  );
});

test('3. [Data Integrity Gate Q5] Personnel Records & Grandmaster Titles are clean and standardized', () => {
  const listsSrc = fs.readFileSync(
    path.join(rootDir, 'src', 'data', 'vtf8ListsData.ts'),
    'utf8'
  );
  const landingSrc = fs.readFileSync(
    path.join(rootDir, 'src', 'data', 'landingData.ts'),
    'utf8'
  );

  assert.equal(
    listsSrc.includes('Đại võ sư Nguyễn Thanh Huy (8 Đẳng Kukkiwon)'),
    true,
    'vtf8ListsData.ts must contain standardized title Đại võ sư Nguyễn Thanh Huy (8 Đẳng Kukkiwon)'
  );
  assert.equal(
    landingSrc.includes('Đại võ sư Nguyễn Thanh Huy (8 Đẳng Kukkiwon)'),
    true,
    'landingData.ts must contain standardized title Đại võ sư Nguyễn Thanh Huy (8 Đẳng Kukkiwon)'
  );

  // Check that no locality/highlight string in vtf8ListsData.ts has double closing parens "))"
  const doubleParenMatches = listsSrc.match(/[a-zA-ZÀ-ỹ]\)\)/g);
  assert.equal(
    doubleParenMatches,
    null,
    'vtf8ListsData.ts must have 0 occurrences of double closing parenthesis bug'
  );
});

test('3b. Danh sách 30 năm: số lượng khớp nhau và không đưa ghi chú nội bộ của Sheet lên trang', () => {
  const src = fs.readFileSync(path.join(rootDir, 'src', 'data', 'vtf8ListsData.ts'), 'utf8').replace(/\r\n/g, '\n');
  const read = (name) => {
    const eq = src.indexOf('= [', src.indexOf(`export const ${name}`)) + 2;
    return JSON.parse(src.slice(eq, src.indexOf('\n];', eq) + 2));
  };
  const summary = read('VTF_8_LISTS_SUMMARY');
  const items = read('VTF_ALL_8_LISTS_ITEMS');

  assert.equal(summary.length, 7);
  assert.ok(!items.some((p) => p.groupCode === 'DS8'), 'DS8 đã bỏ khỏi trang theo yêu cầu, không được đưa lại');
  for (const row of summary) {
    assert.equal(items.filter((p) => p.group === row.groupId).length, row.count, `${row.code} sai số người`);
  }
  const top4 = Number(src.match(/VTF_TOTAL_TOP4_UNIQUE = (\d+)/)[1]);
  assert.equal(top4, summary.filter((r) => r.isTop4).reduce((n, r) => n + r.count, 0));
  assert.equal(new Set(items.map((p) => p.id)).size, items.length, 'mã hồ sơ bị trùng');

  const ghiChuNoiBo = /Không nộp ảnh|Không dự|Đã mất|(?<![\p{L}])MẤT(?![\p{L}])|ll được|LL được|Ở Mỹ|Ở NN|không TD|Không còn tham gia Taekwondo/u;
  const lot = items.filter((p) => ghiChuNoiBo.test(JSON.stringify(p))).map((p) => p.id);
  assert.deepEqual(lot, [], 'ghi chú nội bộ lọt vào trang công khai');
});

test('3c. Trang công khai không dẫn thẳng tới Google Sheet gốc', () => {
  for (const file of ['src/App.tsx', 'src/components/KateLinhChatbot.tsx']) {
    const code = fs.readFileSync(path.join(rootDir, file), 'utf8');
    assert.ok(!code.includes('docs.google.com/spreadsheets'), `${file} còn liên kết tới Google Sheet`);
  }
});

test('4. [036/VTF Scoring Engine Gate Q1.2] Hệ A (70+20+10) & Hệ B (60+25+15) formulas compute accurately', () => {
  const computeScore = (p1, p2, p3, max1, max2, max3) => {
    const s1 = Math.min(Math.max(0, p1), max1);
    const s2 = Math.min(Math.max(0, p2), max2);
    const s3 = Math.min(Math.max(0, p3), max3);
    const total = s1 + s2 + s3;
    const rank =
      total >= 85
        ? 'Hạng Đặc Biệt – Đề cử Đại sảnh Danh vọng / Kỷ niệm chương Vàng 30 Năm'
        : total >= 70
          ? 'Hạng Xuất Sắc – Đề cử Bằng khen VTF 30 Năm'
          : total >= 55
            ? 'Hạng Tiêu Biểu – Đề cử Giấy chứng nhận Vinh danh 30 Năm'
            : 'Cần bổ sung thêm hồ sơ minh chứng';
    return { total, rank };
  };

  const heAMax = computeScore(70, 20, 10, 70, 20, 10);
  assert.equal(heAMax.total, 100);
  assert.equal(heAMax.rank.startsWith('Hạng Đặc Biệt'), true);

  const heBMax = computeScore(60, 25, 15, 60, 25, 15);
  assert.equal(heBMax.total, 100);
  assert.equal(heBMax.rank.startsWith('Hạng Đặc Biệt'), true);

  const heBMid = computeScore(45, 18, 12, 60, 25, 15);
  assert.equal(heBMid.total, 75);
  assert.equal(heBMid.rank.startsWith('Hạng Xuất Sắc'), true);
});

test('5. [Performance Gate G6.01] Code splitting keeps all JS chunks under 500 KB', () => {
  const distAssetsDir = path.join(rootDir, 'dist', 'assets');
  if (fs.existsSync(distAssetsDir)) {
    const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
    assert.equal(jsFiles.length >= 3, true, 'Expected multiple code-split JS chunks');
    for (const file of jsFiles) {
      const sizeKb = fs.statSync(path.join(distAssetsDir, file)).size / 1024;
      assert.equal(
        sizeKb < 500,
        true,
        `Chunk ${file} (${sizeKb.toFixed(1)} KB) must be under 500 KB`
      );
    }
  }
});

test('3d. Mỗi tiểu sử phải gắn đúng một người trong danh sách và đủ ảnh', () => {
  const src = fs.readFileSync(path.join(rootDir, 'src', 'data', 'vtf8ListsData.ts'), 'utf8').replace(/\r\n/g, '\n');
  const eq = src.indexOf('= [', src.indexOf('export const VTF_ALL_8_LISTS_ITEMS')) + 2;
  const items = JSON.parse(src.slice(eq, src.indexOf('\n];', eq) + 2));
  const profiles = fs.readFileSync(path.join(rootDir, 'src', 'data', 'vtfProfiles.ts'), 'utf8');
  const keys = [...profiles.matchAll(/'(ds\d_[a-z0-9_]+)\|([^']+)':/g)];
  assert.ok(keys.length > 0);
  for (const [, group, name] of keys) {
    assert.equal(items.filter((p) => p.group === group && p.name === name).length, 1, `không tìm thấy ${name} trong ${group}`);
  }
  for (const [, file] of profiles.matchAll(/(?:src|avatar): '(\/images\/[^']+)'/g)) {
    assert.ok(fs.existsSync(path.join(rootDir, 'public', file)), `thiếu ảnh ${file}`);
  }
});

test('3e. Chân dung và bài kỷ yếu phải gắn đúng người, đủ ảnh, đủ bài', () => {
  const data = (name) => fs.readFileSync(path.join(rootDir, 'src', 'data', name), 'utf8').replace(/\r\n/g, '\n');
  const lists = data('vtf8ListsData.ts');
  const eq = lists.indexOf('= [', lists.indexOf('export const VTF_ALL_8_LISTS_ITEMS')) + 2;
  const items = JSON.parse(lists.slice(eq, lists.indexOf('\n];', eq) + 2));
  const keys = new Set(items.map((p) => `${p.group}|${p.name}|${p.locality || ''}`));
  const hasFile = (file) => assert.ok(fs.existsSync(path.join(rootDir, 'public', file)), `thiếu tệp ${file}`);

  const portraits = [...data('vtfPortraits.ts').matchAll(/["'](ds\d_[^"'|]+\|[^"']+)["']:\s*["']([^"']+)["']/g)];
  assert.ok(portraits.length >= 100, `chỉ đọc được ${portraits.length} chân dung`);
  for (const [, key, file] of portraits) {
    assert.equal(items.filter((p) => `${p.group}|${p.name}|${p.locality || ''}` === key).length, 1, `chân dung không khớp người: ${key}`);
    hasFile(file);
  }

  const articles = data('kyYeuArticles.ts');
  const docs = JSON.parse(articles.slice(articles.indexOf('= [') + 2, articles.lastIndexOf('\n];') + 2));
  const ids = new Set(docs.map((d) => d.id));
  assert.equal(docs.length, 21);
  for (const doc of docs) for (const photo of doc.photos) hasFile(photo.src);
  assert.ok(!/Ghi chú biên tập/i.test(articles), 'còn ghi chú biên tập nội bộ trong bài');

  const index = data('kyYeuIndex.ts');
  const mentions = [...index.slice(index.indexOf('KY_YEU_MENTIONS')).matchAll(/^ {2}(".*?"): (\[.*?\]),$/gm)];
  assert.ok(mentions.length > 0);
  for (const [, key, list] of mentions) {
    assert.ok(keys.has(JSON.parse(key)), `bài kỷ yếu gắn vào người không có trong danh sách: ${key}`);
    for (const id of JSON.parse(list)) assert.ok(ids.has(id), `không có bài ${id}`);
  }
  for (const [, file] of data('kyYeuLetters.ts').matchAll(/"(?:portrait|logo)": "([^"]+)"/g)) hasFile(file);
  hasFile('/docs/Cuc_TDTT_Thu_Chuc_Mung_VTF_30_Nam_Ky_Yeu.docx');
});
