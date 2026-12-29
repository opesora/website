// Takes the five Desktop Lite pictures of the website (public/assets/img/lite-*) from the real app.
//
//   node pictures/lite.mjs uk                          Ukrainian, app from ../desktop-lite
//   node pictures/lite.mjs nl D:/myerp/desktop-lite    Dutch, app from the given checkout
//   node pictures/lite.mjs nl D:/myerp/desktop-lite C:/temp/shots    saves elsewhere, for a trial run
//
// Needs Windows, the DEBUG build (target/debug/desktop-lite.exe), node_modules in apps/desktop/ui,
// and `py` with Pillow for WebP. The app's test harness starts the debug build on an empty
// temporary folder, so no real data is opened. The sample business is invented.
// The dates below fit a run on 2026-12-29. On a later day all of them move along, so one invoice
// and one bill are always overdue. In January the profit figures would lose the December entries.
import cp, { spawnSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { syncBuiltinESMExports } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Free text of the sample business. Names of people and companies stay the same in every language.
const TEXTS = {
  en: { project: 'Online shop Atlas', cart: 'Shopping cart', copy: 'Texts', launch: 'Go-live', home: 'Home page', photos: 'Product photos',
    design: 'Web design', logo: 'Logo', print: 'Brochure', care: 'Website care', paper: 'Paper', supplies: 'Office supplies', week: 'Mon–Fri, 40 h' },
  de: { project: 'Online-Shop Atlas', cart: 'Warenkorb', copy: 'Texte', launch: 'Go-live', home: 'Startseite', photos: 'Produktfotos',
    design: 'Webdesign', logo: 'Logo', print: 'Broschüre', care: 'Website-Pflege', paper: 'Papier', supplies: 'Büromaterial', week: 'Mo–Fr, 40 Std.' },
  uk: { project: 'Інтернет-магазин Atlas', cart: 'Кошик', copy: 'Тексти', launch: 'Запуск', home: 'Головна сторінка', photos: 'Фото товарів',
    design: 'Вебдизайн', logo: 'Логотип', print: 'Брошура', care: 'Підтримка сайту', paper: 'Папір', supplies: 'Канцтовари', week: 'Пн–Пт, 40 год' },
  nl: { project: 'Webshop Atlas', cart: 'Winkelwagen', copy: 'Teksten', launch: 'Livegang', home: 'Startpagina', photos: 'Productfoto’s',
    design: 'Webdesign', logo: 'Logo', print: 'Brochure', care: 'Websiteonderhoud', paper: 'Papier', supplies: 'Kantoorartikelen', week: 'ma–vr, 40 uur' },
};
const NAME = 'Studio Lindenhof';
const TAKEN = '2026-12-29';

const [language, checkout = fileURLToPath(new URL('../../desktop-lite', import.meta.url)), out = fileURLToPath(new URL('../public/assets/img', import.meta.url))] =
  process.argv.slice(2);
const words = TEXTS[language];
if (!words) throw Error('Usage: node pictures/lite.mjs ' + Object.keys(TEXTS).join('|') + ' [desktop-lite checkout] [output folder]');

// The harness reads these when it is loaded.
process.env.OPESORA_GUIDE_LANGUAGE = language;
process.env.OPESORA_VIEWPORT = '1600x1000';
delete process.env.OPESORA_GUIDE;
// The harness starts WebView2 in American English. Date fields and file buttons are drawn by
// WebView2, and on a customer's computer they follow Windows, so start it in the picture's language.
const { spawn } = cp;
cp.spawn = (file, args, options) => {
  const key = 'WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS';
  const env = options?.env?.[key] ? { ...options.env, [key]: options.env[key].replace('--lang=en-US', '--lang=' + language) } : options?.env;
  return spawn(file, args, { ...options, ...(env && { env }) });
};
syncBuiltinESMExports();
const { root, run, t } = await import(pathToFileURL(resolve(checkout, 'apps/desktop/ui/test/harness.mjs')).href);

const now = new Date().toLocaleDateString('sv', { timeZone: 'Europe/Berlin' });
const moved = Math.max(0, Date.parse(now) - Date.parse(TAKEN));
const day = (date) => new Date(Date.parse(date) + moved).toISOString().slice(0, 10);
const shots = await mkdtemp(join(tmpdir(), 'opesora-lite-pictures-'));
const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The ways into the pages, for both runs.
const paths = (page) => {
  const area = (key) => page.locator('.areas').getByRole('button', { name: t(key), exact: true }).click();
  const open = async (group, ...tasks) => {
    await area(group);
    for (const key of tasks) await page.locator('.rail').getByRole('button', { name: t(key), exact: true }).click();
  };
  return { area, open };
};

async function fillBook(page, click) {
  page.setDefaultTimeout(15000);
  const { area, open } = paths(page);
  // A field by the start of its label, because units and hints follow the label on the screen.
  const field = (label, part = page) =>
    part.locator('label').filter({ hasText: new RegExp('^\\s*' + escaped(label)) }).first().locator('input,select,textarea').first();
  const fill = (key, value, part) => field(t(key), part).fill(value);
  const button = (key) => page.getByRole('button', { name: t(key), exact: true });
  const post = async () => {
    await click(t('reviewSale'));
    await click(t('confirmSale'));
    await button('confirmSale').waitFor({ state: 'detached' });
  };
  const party = async (kind, code, name) => {
    await open('records', kind);
    await click(t('new'));
    await fill('code', code);
    await fill('name', name);
    await fill('terms_days', '14');
    await click(t('save'));
    await page.getByText(name, { exact: true }).first().waitFor();
  };
  await party('customers', 'C-001', 'Bäckerei Sommer');
  await party('customers', 'C-002', 'Atlas Fahrräder');
  await party('customers', 'C-003', 'Praxis am Markt');
  await party('suppliers', 'S-001', 'Papierhaus Nord');

  const invoice = async (customer, name, net, date, paid) => {
    await area('home');
    await click(t('newInvoice'));
    await field(t('customer')).selectOption(customer);
    await fill('date', date);
    await page.getByLabel(t('name') + ' 1', { exact: true }).fill(name);
    await page.getByLabel(t('price') + ' 1', { exact: true }).fill(net);
    await page.getByLabel(t('vat.code') + ' 1', { exact: true }).selectOption('UST19');
    await click(t('save'));
    await click(t('issue'));
    await fill('issueDate', date);
    await fill('completion', date);
    await fill('reference', name);
    await post();
    if (!paid) return;
    await click(t('receive'));
    await fill('date', paid.date);
    await fill('reference', name);
    if (paid.gross) await field(t('gross')).fill(paid.gross);
    await post();
  };
  await invoice('C-001', words.design, '1530', day('2026-12-01'), { date: day('2026-12-14') });
  await invoice('C-002', words.logo, '570', day('2026-12-05'));
  await invoice('C-003', words.print, '880', day('2026-12-15'), { date: day('2026-12-22'), gross: '500' });
  await invoice('C-001', words.care, '425', day('2026-12-24'));

  const bill = async (reference, name, net, date, due) => {
    await open('purchases', 'bills');
    await click(t('newBill'));
    await field(t('supplier')).selectOption('S-001');
    await fill('reference', reference);
    await fill('date', date);
    await fill('due', due);
    await field(t('costCategory')).selectOption('office');
    await fill('description', name);
    await fill('net', net);
    await field(t('vat.code')).selectOption('UST19');
    await page.locator('input[type=file]').last().setInputFiles({
      name: reference + '.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 ' + reference),
    });
    await post();
  };
  await bill('PN-2291', words.paper, '240', day('2026-12-07'), day('2026-12-21'));
  await bill('PN-2304', words.supplies, '118', day('2026-12-15'), day('2026-12-29'));
  await bill('PN-2317', words.paper, '365', day('2026-12-18'), day('2027-01-01'));
  await bill('PN-2330', words.supplies, '86.50', day('2026-12-24'), day('2027-01-08'));

  await open('personnel', 'staffList');
  await click(t('hr_hire'));
  await fill('hr_start', '2026-01-01');
  await fill('hr_id', 'E-1');
  await fill('name', 'Mara Linden');
  await fill('hr_pattern', words.week);
  await fill('hr_opening', '28');
  await click(t('preview'));
  await click(t('st_confirm'));
  await button('st_confirm').waitFor({ state: 'hidden' });

  await open('projectsArea', 'projects');
  await click(t('projects.new'));
  const plan = page.locator('[data-project-form]');
  await fill('code', 'P1', plan);
  await fill('name', words.project, plan);
  await field(t('customer'), plan).selectOption('C-002');
  await field(t('projects.status'), plan).selectOption('active');
  await fill('projects.budgetHours', '60', plan);
  await fill('projects.budgetAmount', '5400', plan);
  await fill('projects.rate', '90', plan);
  await click(t('save'));
  await page.locator('[data-project-head]').waitFor();
  for (const [title, hours] of [[words.photos, '12'], [words.home, '16'], [words.cart, '18'], [words.copy, '8'], [words.launch, '6']]) {
    await click(t('projects.addTask'));
    const task = page.locator('[data-task-form]');
    await fill('projects.title', title, task);
    await fill('projects.estimate', hours, task);
    await field(t('projects.assignee'), task).selectOption({ index: 1 });
    await click(t('save'));
    await task.waitFor({ state: 'detached' });
  }
  for (const [title, date, hours] of [[words.photos, '2026-12-16', '7.5'], [words.photos, '2026-12-17', '4'], [words.home, '2026-12-22', '6']]) {
    await click(t('projects.logTime'));
    const time = page.locator('[data-time-form]');
    await fill('date', day(date), time);
    await fill('projects.work', title, time);
    await field(t('projects.task'), time).selectOption({ label: title });
    await fill('projects.hours', hours, time);
    await time.getByRole('button', { name: t('save'), exact: true }).click();
    await time.waitFor({ state: 'detached' });
  }
  await click(t('projects.board'));
  const move = async (title, column) => {
    await page.getByRole('group', { name: title, exact: true }).dragTo(page.locator(`[data-column="${column}"]`));
    await page.locator(`[data-column="${column}"]`).getByRole('group', { name: title, exact: true }).waitFor();
  };
  await move(words.photos, 'done');
  await move(words.home, 'in_progress');
}

async function takePictures(page) {
  page.setDefaultTimeout(15000);
  const { open } = paths(page);
  // The layout of a 1440x900 window, drawn at 1600x1000 so that text stays sharp.
  const cdp = await page.context().newCDPSession(page);
  let zoom;
  const resize = async (width) => {
    const height = Math.round(width / 1.6);
    zoom = 1600 / width;
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: zoom, mobile: false });
    await page.waitForFunction((w) => innerWidth === w, width);
  };
  await resize(1440);
  // `height` in pixels of the finished picture.
  const shot = async (name, height = 1000) => {
    // Neither a pointer nor a focus ring may show.
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.activeElement?.blur());
    await sleep(1000);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(shots, name + '.png'), Buffer.from(data, 'base64'));
    heights[name] = height;
  };

  const overdue = page.locator('[data-tile="overdue"]');
  await overdue.waitFor();
  // Where the euro is written "EUR", a figure can be too wide for its column and breaks inside the
  // word. A slightly narrower window has one column less, and the figures fit.
  const broken = () => page.evaluate(() => [...document.querySelectorAll('.overview button:not(.late)')].some((figure) => {
    const range = document.createRange();
    range.selectNodeContents(figure);
    return new Set([...range.getClientRects()].map((line) => Math.round(line.top))).size > 1;
  }));
  let width = 1440;
  while ((await broken()) && width > 1300) await resize((width -= 4));
  if (await broken()) throw Error('Figures on the start page do not fit');
  console.log('Window for the start page:', width);
  const { y, height } = await overdue.boundingBox();
  // Down to just below the first row of tiles.
  await shot('home', Math.round((y + height) * zoom) + 25);
  await resize(1440);
  await open('sales', 'invoices');
  await page.getByText('TEST-INV-00004', { exact: true }).waitFor();
  await shot('sales');
  await open('purchases', 'bills');
  await page.getByText('TEST-BILL-00004', { exact: true }).waitFor();
  await shot('purchases');
  await open('financeArea', 'reportsGroup', 'balanceSheet');
  await page.getByRole('heading', { name: t('balanceSheet'), exact: true }).waitFor();
  await shot('finance');

  // Close every tab but the overview, so that the strip has no scrollbar in the last picture.
  const tabs = page.locator('[data-work-tabs]').getByRole('button', { name: new RegExp('^' + escaped(t('close')) + ' ') });
  while ((await tabs.count()) > 1) {
    const left = await tabs.count();
    await tabs.last().click();
    await page.waitForFunction((n) => document.querySelectorAll('[data-work-tabs] [role=tab]').length < n, left);
  }
  await open('projectsArea', 'projects');
  await page.locator('[data-project="P1"] button').first().click();
  await page.getByRole('button', { name: t('projects.board'), exact: true }).click();
  await page.locator('[data-column="done"] .card').waitFor();
  // The page a little down, and the project down to its task board.
  await page.evaluate(() => {
    scrollTo(0, 36);
    const tasks = document.querySelector('[data-project-tasks]');
    tasks.closest('.detail').scrollTop += tasks.getBoundingClientRect().top - 430;
  });
  await shot('project');
}

const start = async (_, page) => {
  const click = (key) => page.getByRole('button', { name: t(key), exact: true }).click();
  const box = (key) => page.getByLabel(t(key), { exact: true });
  await box('businesses.businessName').fill(NAME);
  // A German business, as in the other languages: its VAT gives the same figures.
  await page.getByRole('combobox', { name: t('guided.country'), exact: true }).selectOption('DE');
  await page.locator('form input[type=checkbox][value=projects]').check();
  for (const id of ['stock', 'workshop', 'workbench']) {
    const box = page.locator(`form input[type=checkbox][value=${id}]`);
    if (await box.count()) await box.uncheck();
  }
  await click('guided.next');
  await box('guided.empty').check();
  await click('guided.next');
  await click('guided.create');
  await click('guided.open');
  return true;
};

// Quality 82 gives the file sizes of the pictures already on the site.
const CONVERT = `
import sys, json
from PIL import Image
shots, out, language, heights = sys.argv[1:]
for name, height in json.loads(heights).items():
    picture = Image.open(f'{shots}/{name}.png').convert('RGB')
    assert abs(picture.width - 1600) < 2 and abs(picture.height - 1000) < 2, picture.size
    picture = picture.crop((0, 0, 1600, min(height, 1000)))
    for width in (1600, 800):
        part = picture if width == 1600 else picture.resize((800, round(height / 2)), Image.LANCZOS)
        part.save(f'{out}/lite-{name}-{language}-{width}.webp', quality=82, method=6)
`;
const heights = {};
try {
  await run(2, fillBook, start, root, NAME);
  // A new browser profile: no open tabs and no messages from filling the book.
  await run(3, takePictures, undefined, root, NAME);
  const { status } = spawnSync('py', ['-c', CONVERT, shots, resolve(out), language, JSON.stringify(heights)], { stdio: 'inherit' });
  if (status) throw Error('Converting to WebP failed');
  console.log('Pictures saved in', resolve(out));
} finally {
  await rm(shots, { recursive: true, force: true });
  await rm(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
}
