// Takes the Opesora Press pictures of the website from a Press checkout.
//
//   node pictures/press.mjs <path to the Press checkout> [--public] [--out <folder>]
//
// Example: node pictures/press.mjs D:/opesora-press/community
//
// Writes press-editor-{en,de,uk,nl}-{1600,800}.webp to public/assets/img, or to --out.
// --public also takes press-journal and press-company, the two starter sites.
//
// Needs Go, the installed admin/node_modules of the checkout (Playwright with its Chromium)
// and Python with Pillow (`py` on Windows, `python3` elsewhere). Press is built into a
// temporary folder and runs there with its own data. Nothing in the checkout changes, and
// the folder is removed at the end.
import { execFileSync, spawn } from "node:child_process";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const withPublic = args.includes("--public");
const outAt = args.indexOf("--out");
const out = resolve(outAt < 0 ? fileURLToPath(new URL("../public/assets/img/", import.meta.url)) : args[outAt + 1]);
const checkout = args.find((arg, i) => !arg.startsWith("--") && (outAt < 0 || i !== outAt + 1));
if (!checkout) {
  console.error("Usage: node pictures/press.mjs <path to the Press checkout> [--public] [--out <folder>]");
  process.exit(1);
}
const root = resolve(checkout);
const { chromium } = createRequire(join(root, "admin", "package.json"))("@playwright/test");
const windows = process.platform === "win32";

// In 0.11 the German toolbar needs 1660 px to stay on one row (Dutch 1650, Ukrainian 1570,
// English 1500). From 1500 px the outline is wide enough for "Dokumentgliederung" on one line.
// Pictures are taken larger and scaled down to 1600 px.
const editorView = { width: 1680, height: 1028 };
// The editor panes end about 13 px above the window's lower edge and leave a white strip there.
// The window is this much higher than the picture, which cuts the strip off.
const spare = 20;
const editorSize = [1600, 979];
const publicView = { width: 1440, height: 900 };
const essay = "The Light at Platform Four";

// The starter essay, in the order of its paragraphs and headings.
const translations = {
  de: {
    title: "Das Licht an Gleis vier",
    excerpt: "Ein später Zug, eine unzuverlässige Anzeigetafel und die Kunst, mit einem Fremden zu warten.",
    caption: "Eine Illustration aus Miras Notizbuch.",
    texts: [
      "Um zehn nach elf stand auf der Tafel über Gleis vier, der Zug komme um zehn nach elf. Um elf nach stand dort elf nach. Der Mann am anderen Ende des Unterstands, an dessen Mantelärmel ein D-Ring hing, nahm die Hände aus den Taschen, sah auf die Uhr und steckte sie wieder ein. Dreimal machte er diese kleine Probe, dann gab er es auf. Ich gab es um Viertel nach auf, und erst da fiel mir auf, dass die Tafel für die Gegenrichtung dunkel geworden war.",
      "Der Bahnhof liegt jenseits einer Straße, an der aus Lagerhäusern Teppichläden geworden sind. Ich hatte meiner Schwester ein Paket gebracht, und sie hatte angeboten, mich nach Hause zu fahren. Ich sagte, ich nähme den letzten Zug, weil ich es so geplant und mir den Abend schon darum herum eingerichtet hatte: zwölf Minuten Fahrt und ein Heimweg, auf dem mir niemand sagte, wie schnell es dunkel wurde.",
      "Drei Plätze zum Warten",
      "Auf der Bank im Unterstand war Platz für vier, wenn man sich zur Seite drehte, um einander durchzulassen. Das hintere Ende war trocken. In der Mitte tropfte es aus einem Riss im Kunststoffdach, und auf dem Platz am Eingang zog der Wind um die Glaskante. Dort saß ich. Der Mann im Mantel blieb stehen, statt den guten Platz zu nehmen, obwohl ich gesehen hatte, wie er es bei seiner Ankunft erwog. Man kann sich so hinsetzen, dass klar wird: Dieser Platz ist noch frei. Ich versuchte gerade, das hinzubekommen.",
      "Ein Junge, der umgestiegen war, kam die Rampe herunter und trug eine Kuchenschachtel an einer Schlaufe aus Schnur. Er kippte sie, um auf sein Handy zu sehen, und hielt sie sofort wieder gerade. „Nicht kippen“ stand auf einem Aufkleber an der Seite. Er blieb genau unter der Anzeigetafel stehen, wo er sich den Hals hätte verrenken müssen, und sah stattdessen uns an.",
      "„Macht die das immer?“",
      "„Manchmal gibt sie auf“, sagte der Mann. „Noch hat sie nicht aufgegeben.“",
      "Der Junge setzte sich in die Mitte der Bank. Eine Weile hob er die Schachtel jedes Mal ein wenig an, wenn ein Tropfen den Deckel traf. Schließlich stellte er sie auf die Knie und legte seinen Schal über den Spalt im Deckel. Keiner von uns bot ihm den trockenen Platz an. Wer aufgerückt wäre, hätte zugegeben, dass wir längst wussten, welcher es war.",
      "Was die Tafel uns sagen konnte",
      "An der Treppe hing ein Aushang mit einer Telefonnummer und einem Feld für ein Aktenzeichen. Zwischen Papier und Folie war Regen gelaufen. Von der Telefonnummer waren nur noch die letzten vier Ziffern zu lesen. Der Mann erzählte, er habe früher auf einem Gelände gearbeitet, auf dem eine Alarmanlage zwei Anzeigen hatte. Verlor eine den Kontakt zur Zentrale, leuchteten ihre Lampen genauso weiter, bis jemand kam und sie zurücksetzte. Bahnhofsuhren mochte er, weil eine Uhr falsch gehen und sich trotzdem bewegen kann.",
      "Um neunundzwanzig nach kam eine Mitarbeiterin in gelber Jacke die Rampe herunter und sagte, der Zug sei am vorigen Bahnhof durch. Wir fragten, warum die Tafel nie eine Verspätung angezeigt habe. Sie hob einen Finger zur Uhr, dieselbe Bewegung, die der Mann vorhin mit halb aus der Tasche gezogener Hand gemacht hatte. „Eine neue Zeit bekommt sie erst, wenn es eine neue Zeit gibt. Bis dahin fragt sie immer wieder, ob er schon da ist.“",
      "Der Junge lachte als Erster, ganz leise. Ich hatte fast zwanzig Minuten lang jede neue Minute auf der Tafel als Ermutigung verstanden. Er hatte in dieser Zeit versucht, einen Kuchen gerade zu halten. Als wir aufstanden, um die Mitarbeiterin durchzulassen, tauschten wir die Plätze, und er schob die Schachtel auf das trockene Ende, als wäre es das Selbstverständlichste der Welt.",
      "Der Zug fuhr langsam ein. Der Mann im Mantel wartete an der Tür, während der Junge die Schachtel über den Spalt hob. Nach dem Einsteigen sah ich, wie er mit dem Daumen den losen Ring an seinem Ärmel drehte, bis er flach lag.",
    ],
  },
  uk: {
    title: "Світло на четвертій платформі",
    excerpt: "Пізній потяг, примхливе табло і мистецтво чекати поруч із незнайомцем.",
    caption: "Ілюстрація з нотатника Міри.",
    texts: [
      "О двадцять третій десять табло над четвертою платформою показувало, що потяг прибуде о двадцять третій десять. За хвилину воно показувало вже двадцять третю одинадцять. Чоловік у дальньому кінці навісу, у пальті з металевим кільцем на рукаві, вийняв руки з кишень, глянув на годинник і знову їх сховав. Він повторив цю маленьку перевірку тричі й облишив. Я здався о чверть по одинадцятій і саме тоді помітив, що табло протилежного напрямку згасло.",
      "Станція стоїть за дорогою, де колишні склади стали крамницями килимів. Я привозив сестрі пакунок, і вона пропонувала відвезти мене додому. Я відповів, що поїду останнім потягом, бо так запланував і вже вибудував довкола цього свій вечір: дванадцять хвилин у вагоні й дорога додому пішки, де ніхто не казатиме, як швидко темніє.",
      "Три місця для чекання",
      "На лавці під навісом могли вміститися четверо, якби поверталися боком, пропускаючи одне одного. Дальній край був сухий. Посередині капало з тріщини в пластиковому даху, а на місце біля входу з-за скла задував вітер. Там я й сидів. Чоловік у пальті стояв, хоча я бачив, як він, прийшовши, придивлявся до доброго місця. Можна сісти так, щоб усі зрозуміли: ти притримуєш місце для іншого. Саме це я й намагався зробити.",
      "Пандусом спустився хлопець, який щойно зробив пересадку. Він ніс коробку з пекарні за мотузяну петлю. Нахилив її, щоб глянути в телефон, і одразу вирівняв. На боці була наліпка «Не перевертати». Він зупинився просто під табло, де довелося б задирати голову, і натомість подивився на нас.",
      "«Воно завжди так?»",
      "«Іноді воно здається, — сказав чоловік. — Поки що не здалося».",
      "Хлопець сів посередині лавки. Якийсь час він трохи піднімав коробку щоразу, як на кришку падала крапля. Зрештою поставив її на коліна й накрив щілину в кришці шарфом. Ніхто з нас не запропонував йому сухого місця. Посунутися означало б визнати, що ми давно зрозуміли, котре з них сухе.",
      "Що могло сказати нам табло",
      "Біля сходів висіло оголошення з номером телефону й рамкою для номера звернення. Між папір і пластик затекла дощова вода. Від номера телефону можна було прочитати лише останні чотири цифри. Чоловік розповів, що колись працював на об’єкті, де сигналізація мала два табло. Якщо одне втрачало зв’язок із диспетчерською, його лампочки світилися так само, доки хтось не приходив його перезапустити. Вокзальні годинники він любив, бо годинник може помилятися й усе одно йти.",
      "О двадцять третій двадцять дев’ять пандусом спустилася працівниця в жовтій куртці й сказала, що потяг проїхав попередню станцію. Ми спитали, чому табло жодного разу не показало затримки. Вона підняла палець до годинника — тим самим рухом, що й чоловік раніше, коли наполовину вийняв руку з кишені. «Новий час з’являється, коли він є. А доти воно все питає, чи потяг уже тут».",
      "Хлопець засміявся перший, тихенько. Я майже двадцять хвилин сприймав кожну нову хвилину на табло як підбадьорення. Він увесь цей час намагався тримати торт рівно. Підвівшись, щоб пропустити працівницю, ми помінялися місцями, і він поставив коробку на сухий край так, ніби це найприродніша річ у світі.",
      "Потяг під’їхав повільно. Чоловік у пальті чекав біля дверей, поки хлопець переносив коробку над проміжком. Коли ми зайшли, я побачив, як він великим пальцем повернув кільце на рукаві, щоб воно лягло рівно.",
    ],
  },
  nl: {
    title: "Het licht op perron vier",
    excerpt: "Een late trein, een onbetrouwbaar vertrekbord en de kunst van het wachten met een vreemde.",
    caption: "Een illustratie uit Mira’s notitieboek.",
    texts: [
      "Om tien over elf stond op het bord boven perron vier dat de trein om tien over elf zou komen. Om elf over stond er elf over. De man aan de andere kant van het wachthokje, met een D-ring aan een mouw van zijn jas, haalde zijn handen uit zijn zakken, keek op de klok en stopte ze weer weg. Drie keer deed hij dit proefje, toen gaf hij het op. Ik gaf het op om kwart over, en pas toen zag ik dat het bord voor de andere richting donker was geworden.",
      "Het station ligt aan de overkant van een weg waar de pakhuizen tapijtwinkels zijn geworden. Ik had mijn zus een pakje gebracht en zij had aangeboden me thuis te brengen. Ik zei dat ik de laatste trein nam, omdat ik dat zo had bedacht en er al een kleine avond omheen had gemaakt: twaalf minuten in de trein en een wandeling naar huis zonder iemand die me vertelde hoe snel het donker werd.",
      "Drie plekken om te wachten",
      "Op de bank in het wachthokje was plaats voor vier, als je opzij draaide om elkaar erlangs te laten. Het verste eind was droog. In het midden drupte het uit een scheur in het plastic dak, en op de plek bij de ingang kwam de wind om de rand van het glas. Daar zat ik. De man in de jas bleef staan in plaats van de goede plek te nemen, al had ik gezien dat hij het bij aankomst overwoog. Je kunt zo gaan zitten dat duidelijk is dat je een plaats vrijhoudt. Dat probeerde ik.",
      "Een jongen die was overgestapt kwam de helling af met een gebaksdoos aan een lus van touw. Hij hield de doos scheef om op zijn telefoon te kijken en meteen weer recht. Op een sticker aan de zijkant stond ‘niet kantelen’. Hij bleef precies onder het vertrekbord staan, waar hij zijn nek had moeten verdraaien om het te zien, en keek in plaats daarvan naar ons.",
      "‘Doet hij dit altijd?’",
      "‘Soms geeft hij het op’, zei de man. ‘Nu nog niet.’",
      "De jongen ging in het midden van de bank zitten. Een tijdje tilde hij de doos telkens iets op als er een druppel op het deksel viel. Uiteindelijk zette hij de doos op zijn knieën en legde hij zijn sjaal over de kier in het deksel. Geen van ons bood hem de droge plek aan. Wie opschoof, gaf toe dat we allang wisten welke dat was.",
      "Wat het bord ons kon vertellen",
      "Bij de trap hing een bericht met een telefoonnummer en een vakje voor een meldingsnummer. Tussen het papier en het plastic was regen gelopen. Van het telefoonnummer waren alleen de laatste vier cijfers nog leesbaar. De man vertelde dat hij vroeger op een terrein werkte waar een alarm twee schermen had. Raakte een ervan het contact met kantoor kwijt, dan bleven de lampjes precies zo branden tot iemand het kwam resetten. Hij hield van stationsklokken, omdat een klok verkeerd kan staan en toch loopt.",
      "Om negenentwintig over kwam een medewerkster in een geel jack de helling af met het nieuws dat de trein het vorige station voorbij was. We vroegen waarom het bord nooit een vertraging had getoond. Ze stak een vinger op naar de klok, hetzelfde gebaar dat de man eerder had gemaakt met zijn hand half uit zijn zak. ‘Het krijgt een nieuwe tijd als er een nieuwe tijd is. Tot dan blijft het vragen of hij er al is.’",
      "De jongen lachte als eerste, zachtjes. Ik had bijna twintig minuten lang elke nieuwe minuut op het bord als aanmoediging opgevat. Hij had in die tijd geprobeerd een taart recht te houden. Toen we opstonden om de medewerkster erdoor te laten, wisselden we van plaats, en hij schoof de doos naar het droge eind alsof het de gewoonste zaak van de wereld was.",
      "De trein kwam langzaam binnen. De man in de jas wachtte bij de deur terwijl de jongen de doos over de spleet tilde. Toen we waren ingestapt, zag ik hoe hij met zijn duim de losse ring aan zijn mouw draaide tot die plat lag.",
    ],
  },
};

const temp = await mkdtemp(join(tmpdir(), "press-pictures-"));
const servers = [];
let browser;

async function startSite(name) {
  const child = spawn(join(temp, windows ? "press.exe" : "press"), ["serve", "--addr", "127.0.0.1:0"], {
    cwd: temp, windowsHide: true, stdio: ["ignore", "pipe", "ignore"],
    env: { ...process.env, PRESS_CONFIG: "", PRESS_DB_DRIVER: "sqlite", PRESS_DATA_DIR: join(temp, name), PRESS_DATABASE_URL: "",
      PRESS_SETUP_KEY_FILE: "", PRESS_BASE_URL: "", PRESS_BACKUP_DIR: "", PRESS_SMTP_PASSWORD: "" },
  });
  servers.push(child);
  return new Promise((done, fail) => {
    const timer = setTimeout(() => fail(new Error("Press printed no setup link")), 30_000);
    child.once("error", fail);
    child.once("exit", code => fail(new Error("Press exited: " + code)));
    let output = "";
    child.stdout.on("data", bytes => {
      output += String(bytes);
      const link = /Setup URL: (http:\/\/\S+)[\r\n]/.exec(output)?.[1];
      if (link) { clearTimeout(timer); done(new URL(link)); }
    });
  });
}

function newPage(viewport, scale) {
  return browser.newContext({ viewport, deviceScaleFactor: scale, colorScheme: "light", locale: "en", timezoneId: "UTC", reducedMotion: "reduce" })
    .then(context => context.newPage());
}

async function setUp(page, name, title, starter) {
  const link = await startSite(name);
  await page.goto(link.href);
  await page.getByLabel("Login").fill("anna");
  await page.getByLabel("Email", { exact: true }).fill("anna@example.test");
  await page.getByLabel("Password", { exact: true }).fill("a local picture passphrase");
  await page.getByLabel("Site title").fill(title);
  await page.getByRole("button", { name: "Create administrator" }).click();
  await page.getByRole("radio", { name: starter }).check();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.waitForURL(url => !url.pathname.includes("setup"));
  await page.waitForLoadState("networkidle");
  return link.origin;
}

/** Calls the admin API as the signed-in owner. */
function api(page, method, path, change) {
  return page.evaluate(async ({ method, path, change }) => {
    const url = "/api/v1" + path;
    const read = await fetch(url);
    if (!read.ok) throw new Error(path + ": " + await read.text());
    if (method === "GET") return read.json();
    const { csrf_token } = await (await fetch("/api/v1/session")).json();
    const headers = { "Content-Type": "application/json", "X-CSRF-Token": csrf_token, "Idempotency-Key": crypto.randomUUID() };
    if (read.headers.get("etag")) headers["If-Match"] = read.headers.get("etag");
    const response = await fetch(url, { method, headers, body: JSON.stringify(change) });
    if (!response.ok) throw new Error(path + ": " + await response.text());
    return response.json();
  }, { method, path, change });
}

function translate(body, { caption, texts }) {
  const copy = structuredClone(body);
  const blocks = copy.blocks;
  const words = blocks.filter(block => block.type === "paragraph" || block.type === "heading");
  if (words.length !== texts.length) throw new Error(`The starter essay changed: ${words.length} text blocks, ${texts.length} translated`);
  texts.forEach((text, i) => { words[i].attrs.text = [{ text }]; });
  const image = blocks.find(block => block.type === "image");
  if (image?.attrs.caption) image.attrs.caption = Array.isArray(image.attrs.caption) ? [{ text: caption }] : caption;
  return copy;
}

function convert(png, name, sizes) {
  execFileSync(windows ? "py" : "python3", ["-c", `
import sys
from PIL import Image
image = Image.open(sys.argv[1]).convert("RGB")
for target in sys.argv[2:]:
    width, height, path = target.split(",", 2)
    image.resize((int(width), int(height)), Image.LANCZOS).save(path, "WEBP", quality=88, method=6)
`, png, ...sizes.map(([width, height]) => [width, height, join(out, `${name}-${width}.webp`)].join(","))], { stdio: "inherit" });
  console.log("Wrote " + sizes.map(([width]) => join(out, `${name}-${width}.webp`)).join(", "));
}

async function editorPictures(page, origin) {
  const { user } = await api(page, "GET", "/session");
  const found = (await api(page, "GET", "/items?type=post&limit=100")).items.find(item => item.title === essay);
  if (!found) throw new Error("The starter essay is missing");
  const original = await api(page, "GET", "/items/" + found.id);
  for (const lang of ["en", "de", "uk", "nl"]) {
    if (lang !== "en") {
      const text = translations[lang];
      await api(page, "PATCH", "/items/" + found.id, { title: text.title, excerpt: text.excerpt, body: translate(original.body, text) });
    }
    await api(page, "PATCH", "/users/" + user.id, { locale: lang });
    await page.goto(`${origin}/admin/items/${found.id}`);
    await page.locator(`html[lang="${lang}"]`).waitFor();
    await page.locator(".editor-width select").selectOption("768");
    const canvas = page.frameLocator("iframe[data-editor-canvas]");
    await canvas.getByText(lang === "en" ? essay : translations[lang].title, { exact: true }).first().waitFor();
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => { document.activeElement?.blur(); return document.fonts.ready; });
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1000);
    const rows = await page.locator(".editor-command-bar").evaluate(bar => bar.getBoundingClientRect().height);
    if (rows > 60) console.warn(`${lang}: the toolbar is ${rows} px high, so it wraps`);
    const png = join(temp, `editor-${lang}.png`);
    await page.screenshot({ path: png, clip: { x: 0, y: 0, ...editorView }, animations: "disabled", caret: "hide" });
    convert(png, "press-editor-" + lang, [editorSize, [800, 490]]);
  }
}

async function publicPicture(origin, name) {
  const visitor = await newPage(publicView, 1600 / publicView.width);
  await visitor.goto(origin);
  await visitor.waitForLoadState("networkidle");
  await visitor.evaluate(() => document.fonts.ready);
  const png = join(temp, name + ".png");
  await visitor.screenshot({ path: png, animations: "disabled", caret: "hide" });
  convert(png, name, [[1600, 1000], [800, 500]]);
  await visitor.context().close();
}

try {
  await mkdir(out, { recursive: true });
  execFileSync("go", ["build", "-o", join(temp, windows ? "press.exe" : "press"), "./cmd/press"], { cwd: root, windowsHide: true, stdio: "inherit" });
  browser = await chromium.launch();
  const page = await newPage({ ...editorView, height: editorView.height + spare }, 3200 / editorView.width);
  const journal = await setUp(page, "journal", "The Near Distance", /Journal|Writer/);
  await editorPictures(page, journal);
  if (withPublic) {
    // The essay is translated by now, so the journal picture comes from a site of its own.
    for (const [name, title, starter] of [["journal", "The Near Distance", /Journal|Writer/], ["company", "Northwind Atelier", /Company/]]) {
      const owner = await newPage(editorView, 1);
      await publicPicture(await setUp(owner, name + "-public", title, starter), "press-" + name);
      await owner.context().close();
    }
  }
} finally {
  await browser?.close();
  await Promise.all(servers.map(child => child.exitCode !== null ? undefined : new Promise(done => { child.removeAllListeners("exit"); child.once("exit", done); child.kill(); })));
  await rm(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
