// Everything you are likely to edit lives in this file.
// Text marked SAMPLE is a stand-in: replace it with your own before you share the site.

export const site = {
  logo: 'LJC - SOCIAL MEDIA MANAGER', // top left corner
  name: 'Leila Jenelle',
  role: 'Social Media Manager',
  tagline: 'Helping individuals and businesses grow their presence on social media.',
  subline: 'I look at the whole picture first: what you do, who you serve and what you want to achieve.',
  location: 'Philippines',
  email: 'leilajenelle67@gmail.com',
  phone: '+63 935 045 9884', // your contact number, e.g. '+63 912 345 6789'. Until it's filled in, the call and message icons on your ID card show but aren't clickable.
  // The contact form's access key from https://web3forms.com (free to get, and safe to show on the site).
  // With a key, the form sends straight from the site. While it is '', the form opens the visitor's email app instead.
  formKey: '2bb958ac-18a5-4a99-adfc-99cb6367aa4e',
  // These stay hidden while they are ''.
  linkedin: 'https://www.linkedin.com/in/leila-jenelle-a-carreon-08782b269',
  facebook: '', // e.g. 'https://www.facebook.com/your-page'
  tiktok: '', // e.g. 'https://www.tiktok.com/@your-name'
  booking: '', // e.g. 'https://calendly.com/your-name'
  resume: '', // put the PDF in the public folder, then write '/its-file-name.pdf'
};

export const sections = [
  { label: 'Home', href: '#main' },
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

// The main button books a call. Until there is a booking link, it goes to the contact form.
export const mainAction = site.booking ? { label: 'Book a Call', href: site.booking } : { label: 'Get in Touch', href: '#contact' };

// The bar under your photo.
export const stats = [
  { big: '3 Years', small: 'In Business Support and Marketing', icon: 'medal' },
  { big: 'Worked With', small: 'Multiple Clients and Business Owners', icon: 'people' },
  { big: 'Available', small: 'Ready to work with you full-time.', icon: 'phone' },
];

export const reasons = [
  'Skilled in editing videos using CapCut and pictures using Canva, both manually and with the help of AI tools.',
  'Creating content that increases engagement.',
  'Planning and organizing posts with a content calendar.',
  'Designing eye-catching graphics.',
  'Producing promotional videos and reels with AI.',
  'Managing Facebook and TikTok accounts.',
];

// role and dates stay hidden while they are ''.
// logo: the business's logo file in src/assets/logos (e.g. luna-elisse.png). Until it's there, a dashed spot shows instead.
export const experience = [
  { company: 'Luna Elisse Online Shop - Clothing Business', logo: 'luna-elisse', role: '', dates: '', text: 'Building Automations, Running Ads, Invoices and Tax Filing, Plus Facebook and TikTok Posting.' },
  { company: 'Tranzzie Eyeglasses - Optical Clinic', logo: 'tranzzie', role: '', dates: '', text: 'Facebook and TikTok Posting.' },
];

// Your pictures go in src/assets with the "picture" name, e.g. project-1.jpg.
// tools: the apps used. A tool shows its logo if src/assets/logos has it (e.g. google-sheets.svg), its name always.
export const projects = [
  {
    title: 'Facebook Auto-Posting',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-1',
    sample: 'project-posting',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it]. Shown as numbered steps.
    how: [
      ['You plan.', 'Add each post to a simple Google Sheet calendar: product details, photos, date and time. Mark it "Ready."'],
      ['The system checks.', 'Every 15 minutes, it looks for a post that is due.'],
      ['AI writes the caption.', "If you've written your own, it uses yours."],
      ['It reviews the post.', 'It checks that the caption includes the price and that the photos work.'],
      ['It publishes to Facebook.', 'It can post text only, one photo or up to 10 photos.'],
      ['It reports back.', 'Your sheet shows "Posted" with the link, or "Failed" with the reason.'],
    ],
    tools: ['n8n', 'Google Sheets', 'Gemini', 'Facebook'],
    result: 'Prepare a week of posts in one sitting, keep your page active, and spend more time serving customers.',
  },
  {
    title: 'AI Invoice Processing',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-2',
    sample: 'project-invoice',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it]. Shown as numbered steps.
    how: [
      ['An invoice arrives by email.', 'The system spots service invoice emails in your Gmail inbox that have a PDF or photo attached.'],
      ['AI reads it.', 'It works with PDF files and JPG or PNG photos.'],
      ['It picks out the key details.', 'This includes the supplier, TIN, date and VAT amounts.'],
      ['It filters the files.', "Attachments that aren't invoices are skipped."],
      ['It records everything.', 'The details are neatly formatted and added as a new row in your Google Sheet.'],
    ],
    tools: ['n8n', 'Gmail', 'Gemini', 'Google Sheets'],
    result: 'Less encoding, organized records and easier bookkeeping.',
  },
  {
    title: 'AI Lead Management',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-3',
    sample: 'project-glasses',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it, and if needed a list of choices under it].
    how: [
      ['A lead comes in.', 'Inquiries are collected from your lead form, website and email.'],
      ['The system cleans the list.', 'Repeat entries are skipped.'],
      ['AI reads and scores each one.', "It rates how promising the lead is and ignores messages that aren't real inquiries."],
      ['Every real lead is saved.', 'The details go into one Google Sheet.'],
      ['The right action happens.', '', [
        'Hot or qualified: your sales team is alerted by email and Telegram.',
        'Unclear: a person is asked to check.',
        'Not ready yet: the lead stays in the sheet for later.',
      ]],
      ['Replies and reminders are prepared.', 'For email leads, a reply is drafted for you to review and send. Every day at 9 AM, you get a reminder about leads nobody has contacted.'],
    ],
    tools: ['n8n', 'Gmail', 'Gemini', 'Google Sheets', 'Telegram'],
    result: 'Know which leads to call first, and stop losing track of the rest.',
  },
];

// The 8 social media posts in Project Works: what each picture shows (read aloud to blind visitors).
// The picture goes in src/assets as work-1.jpg, work-2.jpg… An empty one says "Social media post" and its number.
export const works = [
  'Tranzzie Eyeglasses Facebook post about progressive lenses',
  'Tranzzie Eyeglasses Facebook post about photochromic lenses, indoors and outdoors',
  'Tranzzie Eyeglasses Facebook post for a Buy 1 Take 1 sale',
  'Tranzzie Eyeglasses post about photochromic lenses with blue light protection',
  'Luna Elisse Online Shop post: a guide to choosing loose, baggy, skinny or balloon pants',
  'Luna Elisse Online Shop post: a peek at pants in six colors, asking which is yours',
  'Luna Elisse Online Shop post: Cargo Season, Uniqlo and GU cargo pants',
  'Luna Elisse Online Shop post: Pants Trivia, four fun facts about pants',
];

// "logo" is the file name in src/assets/logos (without the ending). A tool with no logo file yet
// shows its name in letters instead: add e.g. src/assets/logos/ghl.png and it appears.
export const skills = [
  { name: 'Canva', kind: 'Design tool', logo: 'canva' },
  { name: 'CapCut', kind: 'Video editing tool', logo: 'capcut' },
  { name: 'Claude', kind: 'AI tool', logo: 'claude' },
  { name: 'ChatGPT', kind: 'AI tool', logo: 'chatgpt' },
  { name: 'Gemini', kind: 'AI tool', logo: 'gemini' },
  { name: 'n8n', kind: 'Automation tool', logo: 'n8n' },
];

// PRICES: write amounts the way you want them shown, e.g. '$150' or '₱8,000'.
// Anything left as '' shows "Ask for a quote".

// "art" is the moving picture on the card, drawn in src/components/ServiceArt.astro.
export const services = [
  { title: 'Content Planning', text: 'A monthly calendar of what to post and when.', from: '', art: 'planning' },
  { title: 'Graphics and Captions', text: 'Eye-catching posts with captions that are easy to understand.', from: '', art: 'graphics' },
  { title: 'Videos and Reels', text: 'Promotional videos and reels, edited and ready to post.', from: '', art: 'videos' },
  { title: 'Account Management', text: 'Regular posting on Facebook and TikTok, so your accounts stay active.', from: '', art: 'accounts' },
];

// "note" is the small slanted line under the price, "for" the short line after it, "button" the words on the card's button. A package with recommended: true gets the "Recommended" label.
export const packages = [
  {
    name: 'Project-Based', price: '', note: 'Price may vary depending on the project.', for: 'For one campaign, event or batch of posts.', button: 'Start a project',
    includes: ['A plan for your posts', 'Graphics and captions', 'Short videos or reels', 'Files ready to post'],
  },
  {
    name: 'Full-Time', price: '', for: '40 hours a week, for a dedicated social media manager.', button: 'Check availability', recommended: true,
    includes: ['A monthly content calendar', 'Graphics, captions, videos and reels', 'Facebook and TikTok posting', 'Meta Ads setup and checks', 'A weekly progress update'],
  },
];

// The small line under the package cards.
export const priceNote = 'Ad budgets and paid app subscriptions are covered by the client.';

// PAGES AND ACCOUNTS (in Project Works): the pages you handle, in the same order as their pictures
// (src/assets/page-1.png, page-2.png: the top of each profile, down to the followers). Clicking one opens it bigger.
export const pages = [
  { name: 'Luna.Elisse Online Shop on TikTok' },
  { name: 'Tranzzie Eyeglasses on Facebook' },
];
