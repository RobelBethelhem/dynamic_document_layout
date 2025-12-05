import { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

/**
 * Export document to Word format (.docx)
 * @param {string} content - The document content
 * @param {string} filename - The filename for export
 */
export async function exportToWord(content, filename = 'document.docx') {
  const lines = content.split('\n');
  const paragraphs = [];

  lines.forEach((line) => {
    // Skip empty lines
    if (!line.trim()) {
      paragraphs.push(new Paragraph({ text: '' }));
      return;
    }

    // Skip horizontal separator lines
    const isHorizontalLine = /^[\-_=]{10,}$/.test(line.trim());
    if (isHorizontalLine) {
      return;
    }

    // Detect heading types
    const isMainHeading = (line === line.toUpperCase() && line.length < 100 && line.length > 5) || /^አንቀጽ\s+\d+/.test(line);
    const isArticleHeading = /^ARTICLE\s+\d+:/i.test(line) || /^አንቀጽ\s+\d+/.test(line);
    const isNumberedSection = /^\d+\.\d+/.test(line) || /^\d+\./.test(line);

    // Main heading (Title)
    if (isMainHeading) {
      paragraphs.push(
        new Paragraph({
          text: line,
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: {
            before: 480,  // More space before main heading
            after: 360,   // More space after main heading
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Article/Section heading
    if (isArticleHeading) {
      paragraphs.push(
        new Paragraph({
          text: line,
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 360,  // More space before section heading
            after: 240,   // More space after section heading
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Numbered section
    if (isNumberedSection) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              bold: true,
            }),
          ],
          spacing: {
            before: 240,  // More space before numbered section
            after: 180,   // More space after numbered section
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Regular paragraph with text runs for formatting
    const children = [];

    // Split by potential formatting markers and filled fields
    // For now, just add the line as-is preserving spaces
    children.push(
      new TextRun({
        text: line,
      })
    );

    paragraphs.push(
      new Paragraph({
        children,
        spacing: {
          before: 140,  // Increased spacing before paragraph
          after: 140,   // Increased spacing after paragraph
          line: 360     // 1.5 line spacing (240 = single, 360 = 1.5, 480 = double)
        },
      })
    );
  });

  // Create the document
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,    // 1 inch = 1440 twips
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children: paragraphs,
      },
    ],
  });

  // Generate and save the document
  try {
    const blob = await Packer.toBlob(doc);
    saveAs(blob, filename);
    return { success: true };
  } catch (error) {
    console.error('Error exporting to Word:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Export document to Word with better formatting for filled fields
 * @param {string} content - The document content
 * @param {Array} placeholders - Array of placeholder objects
 * @param {Object} formValues - Form values
 * @param {string} filename - The filename for export
 */
export async function exportToWordWithFormatting(content, placeholders, formValues, filename = 'document.docx') {
  const lines = content.split('\n');
  const paragraphs = [];

  lines.forEach((line) => {
    // Preserve empty lines for spacing
    if (!line.trim()) {
      paragraphs.push(new Paragraph({
        text: '',
        spacing: {
          before: 120,  // Add spacing before empty lines
          after: 120    // Add spacing after empty lines
        }
      }));
      return;
    }

    // Skip horizontal separator lines
    const isHorizontalLine = /^[\-_=]{10,}$/.test(line.trim());
    if (isHorizontalLine) {
      return;
    }

    // Detect heading types
    const isMainHeading = (line === line.toUpperCase() && line.length < 100 && line.length > 5) || /^አንቀጽ\s+\d+/.test(line);
    const isArticleHeading = /^ARTICLE\s+\d+:/i.test(line) || /^አንቀጽ\s+\d+/.test(line);
    const isNumberedSection = /^\d+\.\d+/.test(line) || /^\d+\./.test(line);

    // Main heading (Title)
    if (isMainHeading) {
      paragraphs.push(
        new Paragraph({
          text: line,
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: {
            before: 480,  // More space before main heading
            after: 360,   // More space after main heading
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Article/Section heading
    if (isArticleHeading) {
      paragraphs.push(
        new Paragraph({
          text: line,
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 360,  // More space before section heading
            after: 240,   // More space after section heading
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Numbered section
    if (isNumberedSection) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: line,
              bold: true,
            }),
          ],
          spacing: {
            before: 240,  // More space before numbered section
            after: 180,   // More space after numbered section
            line: 360     // 1.5 line spacing
          },
        })
      );
      return;
    }

    // Regular paragraph - highlight filled values
    const children = [];
    let lastIndex = 0;

    // Find filled values in the line and make them bold/underlined
    placeholders.forEach((placeholder) => {
      const value = formValues[placeholder.fieldName];
      if (value && line.includes(value)) {
        const index = line.indexOf(value, lastIndex);

        if (index > lastIndex) {
          // Add text before the value
          children.push(
            new TextRun({
              text: line.substring(lastIndex, index),
            })
          );
        }

        // Add the filled value with formatting (black color, bold, underlined)
        children.push(
          new TextRun({
            text: value,
            bold: true,
            underline: {
              type: 'single',
              color: '000000', // Black color
            },
            color: '000000', // Black text color
          })
        );

        lastIndex = index + value.length;
      }
    });

    // Add remaining text with black color
    if (lastIndex < line.length) {
      children.push(
        new TextRun({
          text: line.substring(lastIndex),
          color: '000000', // Black color
        })
      );
    }

    // If no children were added, just add the whole line with black color
    if (children.length === 0) {
      children.push(new TextRun({
        text: line,
        color: '000000', // Black color
      }));
    }

    paragraphs.push(
      new Paragraph({
        children,
        spacing: {
          before: 140,  // Increased spacing before paragraph
          after: 140,   // Increased spacing after paragraph
          line: 360     // 1.5 line spacing (240 = single, 360 = 1.5, 480 = double)
        },
      })
    );
  });

  // Create the document
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,    // 1 inch = 1440 twips
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children: paragraphs,
      },
    ],
  });

  // Generate and save the document
  try {
    const blob = await Packer.toBlob(doc);
    saveAs(blob, filename);
    return { success: true };
  } catch (error) {
    console.error('Error exporting to Word:', error);
    return { success: false, error: error.message };
  }
}
