export default {
  lang: 'en',
  base: '/en/',
  other: { lang: 'de', label: 'Deutsch' },
  ui: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    footer: 'Footer',
    contact: 'Contact and legal',
    home: 'Opesora home',
    download: 'Download',
    pending: 'The public download is being prepared.',
    tagline: 'Free software that runs on your own machine.',
    shots: 'Screenshots show real program screens with invented sample data.',
  },
  names: { press: 'Press', lite: 'Desktop Lite' },
  legal: {
    privacy: { path: 'privacy/', name: 'Privacy', title: 'Privacy | Opesora', description: 'Which data Opesora Desktop Lite and opesora.com process, why and for how long.' },
    imprint: { path: 'legal-notice/', name: 'Legal notice', title: 'Legal notice | Opesora', description: 'Who provides opesora.com and how to get in touch.' },
  },

  home: {
    title: 'Opesora | Free software that runs on your machine',
    description: 'Opesora Press publishes your website. Opesora Desktop Lite handles quotes, invoices and books for a small business. Both are free and run on your own machine.',
    h1: 'Free software that runs on your machine.',
    lead: 'Opesora makes two programs. One publishes your website. The other looks after the paperwork of a small business. You run them yourself and the data stays with you.',
    press: {
      h: 'Opesora Press',
      p: 'A complete website system in a single program: public site, editor and API.',
      cta: 'See Opesora Press',
      alt: 'The Press editor with an essay open: outline on the left, the page in its real design in the middle',
    },
    lite: {
      h: 'Opesora Desktop Lite',
      p: 'Quotes, invoices, projects and books for a small business, offline on a Windows PC.',
      cta: 'See Desktop Lite',
      alt: 'Desktop Lite start page with cash, overdue invoices and profit of a sample business',
    },
    commonTitle: 'What they have in common',
    common: [
      ['They are free', 'Press is open source under the Apache 2.0 licence. Desktop Lite is freeware.'],
      ['No account with us', 'Install the program and start it. There is no Opesora sign-up in between.'],
      ['Your data stays in your hands', 'Press keeps a site in a database on your server. Desktop Lite keeps each business in its own database on your PC. Both can back up and export.'],
      ['AI is your decision', 'Press and Desktop Lite do their work without AI. If you want an assistant, you connect it yourself and limit what it may do.'],
    ],
    statusTitle: 'Where each one stands',
    statusLead: 'Neither has reached version 1.0. This is what you can expect from each today.',
    statusCols: ['', 'Press', 'Desktop Lite'],
    status: [
      ['Version', '0.9, with 0.10 in development', 'Pilot 0.1.16'],
      ['Use it for', 'Blogs and company sites', 'Trying it out with test data'],
      ['Runs on', 'Windows, Linux and macOS', '64-bit Windows'],
      ['Program languages', 'English, Ukrainian', 'German, English, Ukrainian'],
      ['Licence', 'Open source, Apache 2.0', 'Freeware'],
    ],
  },

  press: {
    title: 'Opesora Press | Your whole website in one program',
    description: 'A free, open-source CMS for blogs and company sites. One program contains the public site, the editor and the API. Imports from WordPress.',
    h1: 'Your whole website in one program.',
    lead: 'Opesora Press is a free content management system for blogs and company sites. The public site, the editor and the API are one file. There is no separate database server to set up.',
    cta: 'How to start',
    facts: 'Version 0.9 · Windows, Linux, macOS · Open source, Apache 2.0',
    heroAlt: 'The Press editor with the essay “The Light at Platform Four”: document outline, live page and block settings',

    editorTitle: 'Write in the page itself',
    editorText: 'The editor shows your text in the design your readers will see. The outline sits on the left and settings on the right. The pictures show version 0.10, which is still in development.',
    editorPoints: [
      ['Check every width', 'Switch the page between phone, tablet and desktop while you write.'],
      ['Build layouts from blocks', 'Rows, grids, images with text, and lists that fill themselves with your latest posts.'],
      ['Work as a team', 'Press shows who has a post open. Drafts can be taken over and recovered, and earlier versions are kept.'],
    ],

    sitesTitle: 'A journal or a company site',
    sitesText: 'Both of these are Press, served by the same program. Pick a starter site at setup, then change colours, menus and content.',
    sites: [
      ['press-journal', 'Journal, for essays, news and magazines', 'Sample blog “The Near Distance” with a large serif headline and an illustrated lead essay'],
      ['press-company', 'Company, for studios and small businesses', 'Sample company site “Northwind Atelier” with a headline, two buttons and an illustration'],
    ],

    startTitle: 'From download to first post',
    start: [
      ['Unpack and start', 'Unzip the archive and run one command.'],
      ['Open the setup link', 'It appears in the terminal. Choose a name, a passphrase and a site title.'],
      ['Write and publish', 'Add a post, press Publish and look at the page.'],
    ],
    termNote: 'On Windows',
    startAfter: 'Try it on your own computer first. For a public site, run the same program on a server with your domain.',

    wpTitle: 'Bring your WordPress site along',
    wpText: 'Press reads the standard WordPress export file. You see what will happen before anything is saved.',
    wp: [
      ['Dry run', 'Counts posts, pages, media and comments and lists anything that needs attention.'],
      ['Import', 'If it is interrupted, it continues where it stopped.'],
      ['Check', 'Compares the result with the export file.'],
      ['Old links keep working', 'Press redirects old addresses to the new pages wherever it can match them.'],
    ],
    wpNote: 'WordPress themes and plugins are not carried over. You can also export everything again, as WordPress XML, as JSON or as a static site.',

    speedTitle: 'Fast with 50,000 posts',
    speedNumber: '2.1 ms',
    speedText: 'For a single post, 95 out of 100 requests took the server about 2.1 milliseconds or less. We measured this without the page cache, on a site with 50,000 posts, two processor cores and 2 GB of memory.',

    listTitle: 'Everything that is included',
    list: [
      ['Content', ['Posts, pages and your own content types', 'Categories, tags and custom taxonomies', 'Media library with image sizes', 'Several languages with linked translations', 'Full-text search and RSS']],
      ['Readers', ['Comments with moderation', 'Forms with stored entries', 'Reader accounts and members-only content', 'Data export and erasure requests']],
      ['Operation', ['Two-factor sign-in and custom roles', 'Audit log and site health', 'Backups you can create and restore in the browser', 'Several sites in one installation', 'SQLite built in, PostgreSQL if you prefer']],
      ['Extension', ['Plugins that run in a WebAssembly sandbox', 'REST API with access tokens', 'Command line for every routine task', 'MCP access for AI assistants, limited by token']],
    ],

    limitsTitle: 'What is still missing',
    limits: [
      'There is no plugin directory yet. You install plugins from a ZIP file.',
      'The programs are not signed yet, so Windows and macOS may show a warning.',
      'The admin interface is available in English and Ukrainian. Your site can use any language.',
      'WebP and AVIF versions of images are not created.',
      'The interface may still change before version 1.0.',
    ],
  },

  lite: {
    title: 'Opesora Desktop Lite | Quotes, invoices and books on your own PC',
    description: 'Free Windows software for small businesses. Quotes, invoices, purchases, projects, stock and accounting, offline and without an account. Currently a pilot for test data.',
    h1: 'Quotes, invoices and books on your own PC.',
    lead: 'Desktop Lite is free Windows software for service businesses, workshops and small traders. It works offline and needs no account.',
    cta: 'Take the tour',
    facts: 'Pilot 0.1.16 · 64-bit Windows · German, English, Ukrainian',
    heroAlt: 'Desktop Lite start page of the sample business “Studio Lindenhof” with cash, overdue invoices and profit',

    tourTitle: 'One working day, one program',
    tourLabel: 'Areas of Desktop Lite',
    tour: [
      ['lite-sales', 'Sales', 'Write a quote, turn it into an order and then an invoice. Record part payments and credit notes, and see which invoices are overdue.', 'Sales list with open, paid and overdue invoices'],
      ['lite-project', 'Projects', 'Plan tasks on a board and log time. Unbilled hours and expenses go into an invoice draft that you check first.', 'Project page with a task board'],
      ['lite-purchases', 'Purchases', 'Enter supplier bills, keep the original file with them and pay in one or more steps. E-invoices can be read in.', 'Four supplier bills, one of them overdue'],
      ['lite-finance', 'Finance', 'Match bank statements, count the till and close the month. Profit and loss, balance sheet and ledger come from the same entries.', 'Balance sheet of the sample business'],
    ],
    moreTitle: 'Switch on what you need',
    more: 'Start with customers and invoices. Stock and job cards, projects, and people with time, leave and travel expenses are separate modules. What you leave off stays out of the menu.',

    deTitle: 'Prepared for Germany',
    deText: 'These outputs are built in. None has been approved by a tax adviser yet, and the app marks them as unreviewed drafts. It never sends anything to an authority.',
    de: [
      ['Chart of accounts', 'SKR03 or SKR04, balance sheet and profit and loss in the German layout'],
      ['VAT', 'Figures for the advance return, EU sales list, small-business exemption, tax due on payment'],
      ['E-invoices', 'Read XRechnung and ZUGFeRD, and create both in the test flow'],
      ['Handover', 'DATEV posting batch and a ZIP for the accountant'],
      ['Tax audit', 'Data export with index.xml, procedure documentation and integrity check'],
    ],

    dataTitle: 'Where your data is',
    data: [
      ['On your PC', 'Each business has its own database. The program runs without an internet connection and sends us no business data.'],
      ['In your backup', 'Local restore points are made automatically. For a second copy, export an encrypted backup to another drive.'],
      ['In your office, if you want', 'With the Team Host, several people share a business over the office network. One PC or Linux machine acts as the host. This part is a trial, too.'],
    ],
    dataNote: 'The database on the PC itself is not encrypted. Protect your Windows account and turn on drive encryption.',

    aiTitle: 'AI is off until you turn it on',
    aiText: 'Every task works without it. In the demo business you can connect a local model through Ollama, your own API key or an MCP assistant. It drafts a quote, for example, and you decide whether to save it. With real business data the connection stays blocked for now.',

    faqTitle: 'Questions',
    faq: [
      ['Can I send real invoices with it?', 'Not yet. The complete flow is there and you can practise it with TEST numbers. Real numbers are locked until the review is finished.'],
      ['Is it really free?', 'Yes. Desktop Lite is freeware. If you connect an AI provider with your own key, that provider may charge you.'],
      ['Does it file my VAT return?', 'No. It works out the figures. You or your tax adviser submit them.'],
      ['Does it connect to the internet?', 'To us only when you want it to: to write to us or to look for updates. Automatic problem reports and the daily update check are off until you turn them on. It fetches exchange rates from the European Central Bank when you press the button.'],
      ['How do I reach you?', 'Write to info@opesora.com. Please leave out customer details and business figures.'],
      ['Does it run on a Mac?', 'Not at present. The desktop program needs 64-bit Windows.'],
      ['How do I try it without entering anything?', 'Open the demo workshop on the start screen. It comes with a sample repair order, parts and a customer.'],
    ],
  },
};
