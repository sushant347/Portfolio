import { jsPDF } from 'jspdf';

const projects = [
  {
    title: 'LipiAI - Nepali Writing Studio',
    date: '2026',
    stack: 'Python, Django REST Framework, React, Electron, python-docx, openpyxl',
    description: 'Built live Roman-to-Devanagari transliteration with selectable spelling suggestions. Added document and spreadsheet editors with Word (.docx) and Excel (.xlsx) import and export.',
    github: 'https://github.com/sushant347/nepali-transliteration-excel-tool',
  },
  {
    title: 'CIIS - Cybercrime Investigation Intelligence System',
    date: '2026',
    stack: 'Python, Django REST Framework, React, PaddleOCR',
    description: 'Built a forensic pipeline that extracts entities from screenshots, chat exports, and receipts. Generated case timelines and risk scores traceable to source evidence.',
    github: 'https://github.com/sushant347/Cybercrime-Investigation-Intelligence-System',
  },
  {
    title: 'CineMatch - Movie Recommendation System',
    date: '2026',
    stack: 'Python, Django REST Framework, React, PostgreSQL, scikit-learn',
    description: 'Combined collaborative filtering and text similarity to rank films. Served personalized results through REST APIs and evaluated ranking quality against baseline recommenders.',
    github: 'https://github.com/sushant347/CineMatch',
  },
  {
    title: 'ElectroNest - E-Commerce Platform',
    date: '2025-2026',
    stack: 'Django REST Framework, React, PostgreSQL, Stripe',
    description: 'Built product search, cart, checkout, and order tracking. Integrated Stripe payments and added demand forecasting to support inventory decisions.',
    github: 'https://github.com/sushant347/ElectroNest',
    demo: 'https://electro-nest.vercel.app/',
  },
  {
    title: 'Nepali News Summarizer',
    date: '2025',
    stack: 'Python, Django REST Framework, React, PostgreSQL, NLP',
    description: 'Aggregated Nepali news into a single dashboard and used NLP to generate summaries, analyze sentiment, and surface topic trends.',
    github: 'https://github.com/sushant347/Nepali-News-Summarizer',
  },
];

const certifications = [
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI and Stanford Online, 2026',
    url: 'https://coursera.org/verify/YZBDKDV5VOGO',
  },
  {
    title: 'Create Machine Learning Models in Microsoft Azure',
    issuer: 'Microsoft, 2026',
    url: 'https://coursera.org/verify/TVKJSA0LOQF7',
  },
  {
    title: 'Fundamentals of AI Agents Using RAG and LangChain',
    issuer: 'IBM, 2026',
    url: 'https://coursera.org/verify/47HM8XRRY4FK',
  },
];

export function downloadCv() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
  doc.setProperties({
    title: 'Sushant Gautam - CV',
    author: 'Sushant Gautam',
    subject: 'Software engineering and applied machine learning',
  });

  const left = 16;
  const right = doc.internal.pageSize.getWidth() - left;
  const width = right - left;
  const ink = '#172538';
  const body = '#283646';
  const muted = '#485564';
  const accent = '#195579';
  let y = 20;

  const style = (size, color = body, weight = 'normal') => {
    doc.setFont('helvetica', weight);
    doc.setFontSize(size);
    doc.setTextColor(color);
  };

  const paragraph = (value) => {
    const size = 10.6;
    style(size);
    const lines = doc.splitTextToSize(value, width);
    doc.text(lines, left, y, { lineHeightFactor: 1.25 });
    y += lines.length * size * 0.3528 * 1.25;
  };

  const heading = (value) => {
    style(11, ink, 'bold');
    doc.text(value, left, y);
    doc.setDrawColor('#c7d1da');
    doc.setLineWidth(0.2);
    doc.line(left, y + 1.5, right, y + 1.5);
    y += 6.4;
  };

  style(27, ink, 'bold');
  doc.text('Sushant Gautam', left, y);
  y += 6.4;
  style(11, accent, 'bold');
  doc.text('Computer Engineering Student | Software Engineering & Applied ML', left, y);
  y += 5.4;

  const contacts = [
    ['Lalitpur, Nepal'],
    ['+977 9869465432', 'tel:+9779869465432'],
    ['sushantgautam98677@gmail.com', 'mailto:sushantgautam98677@gmail.com'],
    ['GitHub', 'https://github.com/sushant347'],
    ['Portfolio', 'https://www.sushantgautam347.com.np/'],
  ];
  let x = left;
  contacts.forEach(([label, url], index) => {
    if (index > 0) {
      style(9.3, muted);
      doc.text(' | ', x, y);
      x += doc.getTextWidth(' | ');
    }
    style(9.3, url ? accent : muted);
    if (url) doc.textWithLink(label, x, y, { url });
    else doc.text(label, x, y);
    x += doc.getTextWidth(label);
  });
  y += 9;

  heading('Profile');
  paragraph('Computer engineering student who builds full-stack applications with Python, Django, React, and PostgreSQL. Project work spans Nepali text processing, recommendation systems, and document and spreadsheet tooling.');
  y += 5;

  heading('Technical Skills');
  paragraph('Python, JavaScript, SQL | React, Django, Django REST Framework, HTML, CSS');
  paragraph('PostgreSQL, scikit-learn, NLP, Azure Machine Learning | Git, Electron');
  y += 5;

  heading('Selected Projects');
  projects.forEach(({ title, date, stack, description, github, demo }) => {
    style(10.5, ink, 'bold');
    doc.text(title, left, y);
    style(9.3, muted);
    doc.text(date, right, y, { align: 'right' });
    y += 4.3;
    style(9.2, muted);
    doc.text(stack, left, y);
    style(9.2, accent);
    let linkRight = right;
    if (demo) {
      const demoWidth = doc.getTextWidth('Live demo');
      doc.textWithLink('Live demo', linkRight - demoWidth, y, { url: demo });
      linkRight -= demoWidth + 4;
    }
    doc.textWithLink('GitHub', linkRight - doc.getTextWidth('GitHub'), y, { url: github });
    y += 4.6;
    paragraph(description);
    y += 4.8;
  });

  heading('Education');
  style(10.5, ink, 'bold');
  doc.text('B.E. in Computer Engineering', left, y);
  style(9.3, muted);
  doc.text('2023-2027 (expected)', right, y, { align: 'right' });
  y += 4.5;
  paragraph('Himalaya Engineering College, Lalitpur, Nepal');
  paragraph('Relevant coursework includes data structures, algorithms, databases, and operating systems.');
  y += 5;

  heading('Selected Certifications');
  certifications.forEach(({ title, issuer, url }) => {
    style(9.8, accent);
    doc.textWithLink(title, left, y, { url });
    style(9.3, muted);
    doc.text(issuer, right, y, { align: 'right' });
    y += 5.4;
  });

  doc.save('Sushant_Gautam_CV.pdf');
}
