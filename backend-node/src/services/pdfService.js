// src/services/pdfService.js
const PDFDocument = require('pdfkit');

/**
 * Generate a styled PDF card from card data.
 * Returns a PDFDocument stream that can be piped to the response.
 */
function generateCardPdf(card) {
  const doc = new PDFDocument({
    size: 'A5',
    layout: 'landscape',
    margins: { top: 50, bottom: 50, left: 50, right: 50 },
  });

  const title = card.title || card.generated?.title || 'Your Card';
  const message = card.message || card.generated?.pages?.join('\n\n') || '';
  const recipient = card.recipient || 'Friend';
  const occasion = card.occasion || '';
  const closing = card.closing || card.generated?.closing || '';

  // Background gradient effect (solid purple-ish color)
  doc.rect(0, 0, doc.page.width, doc.page.height)
    .fill('#6B46C1');

  // Decorative border
  const margin = 20;
  doc.roundedRect(margin, margin, doc.page.width - margin * 2, doc.page.height - margin * 2, 12)
    .lineWidth(2)
    .stroke('#E9D5FF');

  // Title
  doc.fillColor('#FFFFFF')
    .font('Helvetica-Bold')
    .fontSize(28)
    .text(title, 50, 55, {
      align: 'center',
      width: doc.page.width - 100,
    });

  // Decorative line under title
  const titleBottom = doc.y + 10;
  doc.moveTo(doc.page.width / 2 - 60, titleBottom)
    .lineTo(doc.page.width / 2 + 60, titleBottom)
    .lineWidth(1.5)
    .stroke('#E9D5FF');

  // "To" line
  doc.fillColor('#E9D5FF')
    .font('Helvetica-Oblique')
    .fontSize(14)
    .text(`To: ${recipient}`, 50, titleBottom + 15, {
      align: 'center',
      width: doc.page.width - 100,
    });

  if (occasion) {
    doc.fillColor('#D6BCFA')
      .font('Helvetica')
      .fontSize(11)
      .text(`Occasion: ${occasion}`, 50, doc.y + 5, {
        align: 'center',
        width: doc.page.width - 100,
      });
  }

  // Message body
  doc.moveDown(1);
  doc.fillColor('#FFFFFF')
    .font('Helvetica')
    .fontSize(12)
    .text(message, 60, doc.y + 5, {
      align: 'left',
      width: doc.page.width - 120,
      lineGap: 4,
    });

  // Closing
  if (closing) {
    doc.moveDown(1);
    doc.fillColor('#E9D5FF')
      .font('Helvetica-Oblique')
      .fontSize(12)
      .text(closing, 60, doc.y, {
        align: 'right',
        width: doc.page.width - 120,
      });
  }

  // Footer
  doc.fillColor('#D6BCFA')
    .font('Helvetica')
    .fontSize(8)
    .text('Created with MemoryCards AI ✨', 50, doc.page.height - 35, {
      align: 'center',
      width: doc.page.width - 100,
    });

  doc.end();
  return doc;
}

module.exports = { generateCardPdf };
