import {
  ABOUT_CONTENT,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  INTERESTS_LIST,
  LANGUAGES_LIST,
  LEADERSHIP_LIST,
  PROFILE_CONFIG,
  SCHOLARSHIPS_LIST,
  SKILL_CATEGORIES,
  TRAINING_LIST,
} from '../data/portfolioData';

/**
 * Sanitizes text for standard WinAnsi PDF encoding (Helvetica) and escapes PDF string delimiters.
 */
function pdfSafeText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, ' | ')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

interface PdfPageBuilder {
  commands: string[];
  y: number;
}

/**
 * Builds a clean multi-page PDF document from Farzana Jumi's verified CV data
 * without requiring any external binary dependencies.
 */
export function generateCvPdfBlob(linkedinUrl?: string): Blob {
  const pageWidth = 595.28; // A4 pt
  const pageHeight = 841.89;
  const marginX = 50;
  const contentWidth = pageWidth - marginX * 2;
  const bottomMargin = 54;

  const pages: PdfPageBuilder[] = [{ commands: [], y: pageHeight - 54 }];

  const getPage = () => pages[pages.length - 1];

  const ensureSpace = (neededHeight: number) => {
    const current = getPage();
    if (current.y - neededHeight < bottomMargin) {
      pages.push({ commands: [], y: pageHeight - 54 });
    }
  };

  const drawText = (
    text: string,
    x: number,
    y: number,
    size: number,
    font: 'F1' | 'F2',
    rgb: [number, number, number] = [0.1, 0.14, 0.2]
  ) => {
    const page = getPage();
    page.commands.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${pdfSafeText(text)}) Tj ET`
    );
  };

  const drawRule = (y: number, rgb: [number, number, number] = [0.78, 0.82, 0.88], thickness = 0.75) => {
    const page = getPage();
    page.commands.push(
      `q ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${thickness} w ${marginX} ${y.toFixed(2)} m ${(marginX + contentWidth).toFixed(2)} ${y.toFixed(2)} l S Q`
    );
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(34);
    const page = getPage();
    page.y -= 8;
    drawText(title.toUpperCase(), marginX, page.y, 10.5, 'F2', [0.07, 0.16, 0.34]);
    page.y -= 5;
    drawRule(page.y, [0.75, 0.61, 0.22], 1.0);
    page.y -= 15;
  };

  const addParagraph = (text: string, size = 9.5, indent = 0, font: 'F1' | 'F2' = 'F1', rgb: [number, number, number] = [0.18, 0.22, 0.28]) => {
    const maxChars = Math.floor((contentWidth - indent) / (size * 0.51));
    const lines = wrapLine(text, maxChars);
    for (const line of lines) {
      ensureSpace(size + 5);
      const page = getPage();
      drawText(line, marginX + indent, page.y, size, font, rgb);
      page.y -= size + 4;
    }
  };

  // Header Banner
  const firstPage = getPage();
  drawText(PROFILE_CONFIG.name, marginX, firstPage.y, 20, 'F2', [0.06, 0.14, 0.29]);
  firstPage.y -= 18;
  drawText(PROFILE_CONFIG.titleLine, marginX, firstPage.y, 10, 'F2', [0.14, 0.32, 0.62]);
  firstPage.y -= 14;

  const contactPieces = [
    `Email: ${PROFILE_CONFIG.email}`,
    `Mobile: ${PROFILE_CONFIG.mobile}`,
    `Location: ${PROFILE_CONFIG.location}`,
  ];
  if (linkedinUrl && linkedinUrl.trim()) {
    contactPieces.push(`LinkedIn: ${linkedinUrl.trim()}`);
  }
  addParagraph(contactPieces.join('  |  '), 8.8, 0, 'F1', [0.3, 0.36, 0.44]);
  getPage().y -= 4;
  drawRule(getPage().y, [0.06, 0.14, 0.29], 1.2);
  getPage().y -= 14;

  // Profile Summary
  addSectionHeader('Professional Profile');
  addParagraph(PROFILE_CONFIG.intro, 9.5);
  getPage().y -= 3;
  addParagraph(ABOUT_CONTENT.paragraphs[1], 9.2);

  // Experience
  addSectionHeader('Professional Experience');
  for (const exp of EXPERIENCE_LIST) {
    ensureSpace(45);
    addParagraph(`${exp.position} - ${exp.institution}`, 10, 0, 'F2', [0.08, 0.14, 0.24]);
    addParagraph(`${exp.period}  |  ${exp.location}`, 8.8, 0, 'F1', [0.32, 0.38, 0.46]);
    for (const resp of exp.responsibilities) {
      addParagraph(`- ${resp}`, 9, 10);
    }
    getPage().y -= 5;
  }

  // Education
  addSectionHeader('Academic Qualifications');
  for (const edu of EDUCATION_LIST) {
    ensureSpace(32);
    addParagraph(`${edu.degree} in ${edu.subject}`, 9.8, 0, 'F2', [0.08, 0.14, 0.24]);
    addParagraph(`${edu.institution}  |  Year: ${edu.year}  |  Result: ${edu.result}`, 9, 10);
    getPage().y -= 3;
  }

  // Skills
  addSectionHeader('Professional Skills & Expertise');
  for (const cat of SKILL_CATEGORIES) {
    ensureSpace(26);
    const skillNames = cat.skills.map((s) => s.name).join(', ');
    addParagraph(`${cat.title}: ${skillNames}`, 9.2, 0, 'F1');
    getPage().y -= 2;
  }

  // Training & Certifications
  addSectionHeader('Training, Workshops & Certifications');
  for (const tr of TRAINING_LIST) {
    addParagraph(`- ${tr.title} (${tr.year})`, 9, 8);
  }

  // Leadership
  addSectionHeader('Leadership & Extracurricular Activities');
  for (const lead of LEADERSHIP_LIST) {
    const suffix = lead.highlight
      ? ` (${lead.highlight})`
      : lead.period
        ? ` (${lead.period})`
        : '';
    addParagraph(`- ${lead.role}, ${lead.organization}${suffix}`, 9, 8);
  }

  // Scholarships
  addSectionHeader('Scholarships & Achievements');
  for (const sch of SCHOLARSHIPS_LIST) {
    addParagraph(`- ${sch.title}${sch.year ? ` (${sch.year})` : ''}`, 9, 8);
  }

  // Languages & Interests
  addSectionHeader('Languages & Interests');
  addParagraph(
    `Languages: ${LANGUAGES_LIST.map((l) => `${l.name} (${l.proficiency})`).join(' | ')}`,
    9,
    0
  );
  addParagraph(`Interests: ${INTERESTS_LIST.join(', ')}`, 9, 0);

  // Assemble valid PDF 1.4 binary objects
  const objects: string[] = [];
  // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold
  const pageObjStart = 5;
  const pageRefs: string[] = [];

  for (let i = 0; i < pages.length; i++) {
    const pageObjNum = pageObjStart + i * 2;
    pageRefs.push(`${pageObjNum} 0 R`);
  }

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pages.length} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

  pages.forEach((p, idx) => {
    const pageNum = pageObjStart + idx * 2;
    const contentNum = pageNum + 1;
    // Footer page number
    const footerCmd = `BT /F1 8 Tf 0.45 0.50 0.58 rg 50.00 28.00 Td (${pdfSafeText(`Farzana Jumi - Curriculum Vitae | Page ${idx + 1} of ${pages.length}`)}) Tj ET`;
    const streamData = [...p.commands, footerCmd].join('\n');

    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream\nendobj\n`
    );
  });

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerCvPdfDownload(linkedinUrl?: string): void {
  const blob = generateCvPdfBlob(linkedinUrl);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Farzana_Jumi_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
