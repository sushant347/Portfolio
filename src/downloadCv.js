import { jsPDF } from 'jspdf';
import { contactEmail, contactEmailLink } from './contactDetails';

export function downloadCv() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
  doc.setProperties({
    title: 'Sushant Gautam - CV',
    author: 'Sushant Gautam',
    subject: 'Software engineering and applied machine learning',
  });

  /* ── Layout constants ── */
  const PAGE_W = 210;
  const PAGE_H = 297;
  const LEFT = 14;
  const RIGHT = 14;
  const CONTENT_W = PAGE_W - LEFT - RIGHT;
  const LINE = 4.2;

  /* Original navy and burgundy palette */
  const NAVY = [38, 44, 56];
  const ACCENT = [166, 40, 74];
  const HEADING = [26, 26, 30];
  const BODY = [60, 62, 68];
  const RULE = [190, 194, 200];

  let y = 0;

  const setFill = (c) => doc.setFillColor(c[0], c[1], c[2]);
  const setText = (c) => doc.setTextColor(c[0], c[1], c[2]);
  const setDraw = (c) => doc.setDrawColor(c[0], c[1], c[2]);

  const ensureSpace = (needed = 10) => {
    if (y + needed > PAGE_H - 14) {
      doc.addPage();
      y = 18;
    }
  };

  /* ── Header band ── */
  const addHeader = () => {
    setFill(NAVY);
    doc.rect(0, 0, PAGE_W, 26, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(25);
    const first = 'SUSHANT';
    const last = ' GAUTAM';
    doc.setTextColor(255, 255, 255);
    doc.text(first, LEFT, 17.5);
    const firstW = doc.getTextWidth(first);
    setText(ACCENT);
    doc.text(last, LEFT + firstW, 17.5);

    /* contact strip */
    setFill(NAVY);
    doc.rect(0, 28.5, PAGE_W, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(255, 255, 255);
    const contacts = [
      { text: 'Lalitpur, Nepal' },
      { text: '+977 9869465432', url: 'tel:+9779869465432' },
      { text: contactEmail, url: contactEmailLink },
      { text: 'github.com/sushant347', url: 'https://github.com/sushant347' },
      { text: 'sushantgautam347.com.np', url: 'https://www.sushantgautam347.com.np/' },
    ];
    const SEPARATOR = '  |  ';
    const separatorW = doc.getTextWidth(SEPARATOR);
    let cx = LEFT;
    contacts.forEach((contact, i) => {
      const w = doc.getTextWidth(contact.text);
      doc.text(contact.text, cx, 34);
      if (contact.url) {
        doc.link(cx, 30.4, w, 5, { url: contact.url });
      }
      cx += w;
      if (i < contacts.length - 1) {
        doc.text(SEPARATOR, cx, 34);
        cx += separatorW;
      }
    });

    y = 43.5;
  };

  /* ── Section heading with rule ── */
  /* blank line between the end of one section and the next heading */
  const SECTION_GAP = 5;
  let isFirstHeading = true;
  const addHeading = (title) => {
    if (!isFirstHeading) y += SECTION_GAP;
    isFirstHeading = false;
    ensureSpace(24);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(13.5);
    setText(HEADING);
    doc.text(title, LEFT, y);
    y += 1.8;
    setDraw(RULE);
    doc.setLineWidth(0.3);
    doc.line(LEFT, y, PAGE_W - RIGHT, y);
    y += 5.4;
  };

  const addParagraph = (text) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.6);
    setText(BODY);
    const lines = doc.splitTextToSize(text, CONTENT_W);
    ensureSpace(lines.length * LINE + 2);
    doc.text(lines, LEFT, y);
    y += lines.length * LINE + 2;
  };

  /* ── Entry title (left) + date (right), like the job rows ── */
  const addEntry = (title, date) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    setText(HEADING);
    doc.text(title, LEFT, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    setText(BODY);
    doc.text(date, PAGE_W - RIGHT, y, { align: 'right' });
    y += 4.4;
  };

  /* ── Sub-line under an entry (org / stack) ── */
  const addSubline = (text, links = []) => {
    ensureSpace(8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    setText(BODY);
    doc.text(text, LEFT, y);
    if (links.length) drawLinks(links, true);
    y += 4.6;
  };

  const addBullet = (text) => {
    const indent = 4.4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.4);
    setText(BODY);
    const lines = doc.splitTextToSize(text, CONTENT_W - indent);
    ensureSpace(lines.length * LINE + 1.2);
    setFill(BODY);
    doc.circle(LEFT + 1.3, y - 1.1, 0.55, 'F');
    doc.text(lines, LEFT + indent, y);
    y += lines.length * LINE + 1.2;
  };

  /* ── Two-column bullet grid (skills) ── */
  const addBulletColumns = (items) => {
    const colGap = 8;
    const colW = (CONTENT_W - colGap) / 2;
    const half = Math.ceil(items.length / 2);
    const cols = [items.slice(0, half), items.slice(half)];
    const rows = Math.max(cols[0].length, cols[1].length);
    ensureSpace(rows * 5.2 + 2);
    const startY = y;
    cols.forEach((col, ci) => {
      const x = LEFT + ci * (colW + colGap);
      let cy = startY;
      col.forEach((item) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.4);
        setText(BODY);
        const lines = doc.splitTextToSize(item, colW - 4.4);
        setFill(BODY);
        doc.circle(x + 1.3, cy - 1.1, 0.55, 'F');
        doc.text(lines, x + 4.4, cy);
        cy += lines.length * LINE + 1.2;
      });
      y = Math.max(y, cy);
    });
    y += 1.5;
  };

  const drawLinks = (links, rightAligned = false) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    setText(ACCENT);

    const separator = '   |   ';
    const width = links.reduce((sum, { label }) => sum + doc.getTextWidth(label), 0)
      + (links.length - 1) * doc.getTextWidth(separator);
    let x = rightAligned ? PAGE_W - RIGHT - width : LEFT + 4.4;
    links.forEach(({ label, url }, i) => {
      doc.textWithLink(label, x, y, { url });
      x += doc.getTextWidth(label);
      if (i < links.length - 1) {
        doc.text(separator, x, y);
        x += doc.getTextWidth(separator);
      }
    });
  };

  addHeader();

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  setText(ACCENT);
  doc.text('Full Stack Developer  |  Applied Machine Learning  |  Computer Engineering Student', LEFT, y);
  y += 9;

  addHeading('Professional Summary');
  addParagraph(
    'Computer engineering student and full-stack developer focused on applied machine learning and Nepali-language software. Builds React interfaces and Python/Django APIs, with work ranging from live Nepali transliteration in documents and spreadsheets to hybrid movie recommendations and forensic reports that trace findings back to source evidence.'
  );

  addHeading('Technical Skills');
  addBulletColumns([
    'Python, JavaScript, SQL',
    'React, HTML, CSS',
    'Django REST Framework, REST APIs',
    'PostgreSQL',
    'NLP, scikit-learn, model evaluation',
    'Git, Electron',
  ]);

  addHeading('Selected Projects');

  addEntry('LipiAI - Nepali Writing Studio', '2026');
  addSubline('Python, Django REST Framework, React, Electron', [
    { label: 'GitHub', url: 'https://github.com/sushant347/nepali-transliteration-excel-tool' },
  ]);
  addBullet('Implemented live Roman-to-Devanagari transliteration with selectable spelling suggestions.');
  addBullet('Built document and spreadsheet editors with Word (.docx) and Excel (.xlsx) import and export.');
  y += 2;

  addEntry('Campus Service Hub - College CMS', '2026');
  addSubline('React, Bootstrap, FastAPI, SQLAlchemy, MySQL', [
    { label: 'GitHub', url: 'https://github.com/sushant347/Crimson-College-CMS' },
  ]);
  addBullet('Developed a role-based campus portal for academics, complaints, events, and notices.');
  addBullet('Built admin tools to preview menus by role, publish drafts, and restore earlier releases.');
  y += 2;

  addEntry('CIIS - Cybercrime Investigation Intelligence System', '2026');
  addSubline('Python, Django REST Framework, React, PaddleOCR', [
    { label: 'GitHub', url: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System' },
  ]);
  addBullet('Built a pipeline that extracts entities from screenshots, chat exports, and receipts using OCR.');
  addBullet('Generated case timelines and risk scores with references to the underlying evidence.');
  y += 2;

  addEntry('CineMatch - Movie Recommendation System', '2026');
  addSubline('Python, Django REST Framework, React, scikit-learn', [
    { label: 'GitHub', url: 'https://github.com/sushant347/CineMatch' },
  ]);
  addBullet('Combined collaborative filtering with TF-IDF content matching to rank personalized movie recommendations.');
  addBullet('Built a Django REST API and React interface that show why a movie was recommended.');
  y += 2;

  addEntry('ElectroNest - Electronics E-Commerce', '2025-2026');
  addSubline('React, Django REST Framework, PostgreSQL, Stripe', [
    { label: 'GitHub', url: 'https://github.com/sushant347/ElectroNest' },
    { label: 'Live Demo', url: 'https://electro-nest.vercel.app/' },
  ]);
  addBullet('Built product search, cart, and order tracking for a full-stack electronics store.');
  addBullet('Integrated Stripe checkout and added demand forecasting for inventory planning.');

  addHeading('Education');
  addEntry('B.E. in Computer Engineering', '2023-2027 (expected)');
  addSubline('Himalaya Engineering College, Lalitpur, Nepal');

  addHeading('Selected Certifications');
  addBullet('Create Machine Learning Models in Microsoft Azure | Microsoft, 2026');
  addBullet('Fundamentals of AI Agents Using RAG and LangChain | IBM, 2026');
  addBullet('Advanced Learning Algorithms | DeepLearning.AI and Stanford Online, 2026');
  ensureSpace(LINE + 2);
  drawLinks([
    { label: 'Verify Microsoft', url: 'https://coursera.org/verify/TVKJSA0LOQF7' },
    { label: 'Verify IBM', url: 'https://coursera.org/verify/47HM8XRRY4FK' },
    { label: 'Verify Advanced Learning Algorithms', url: 'https://coursera.org/verify/YZBDKDV5VOGO' },
  ]);

  doc.save('Sushant_Gautam_CV.pdf');
}
