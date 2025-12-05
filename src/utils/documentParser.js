/**
 * Document Parser - Automatically detects placeholders in document text
 * Supports patterns like: _______, ........., [____], {{field}}, etc.
 */

export const PLACEHOLDER_PATTERNS = {
  DASH: /-{3,}/g,                 // -------
  UNDERSCORE: /_{3,}/g,           // _______
  DOTS: /\.{3,}/g,                // .........
  BRACKET_UNDERSCORE: /\[_{3,}\]/g, // [_____]
  BRACKET_DOTS: /\[\.{3,}\]/g,    // [.....]
  DOUBLE_BRACE: /\{\{([^}]+)\}\}/g, // {{fieldName}}
  SINGLE_BRACE: /\{([^}]+)\}/g,   // {fieldName}
  SQUARE_BRACKET: /\[([^\]]+)\]/g, // [fieldName]
};

/**
 * Extract all placeholders from document content
 * @param {string} content - The document content
 * @returns {Array} Array of placeholder objects with position and text
 */
export function extractPlaceholders(content) {
  const placeholders = [];
  const usedFieldNames = new Set(); // Track used field names to ensure uniqueness
  let placeholderIndex = 0;

  // Helper function to generate unique field name
  const getUniqueFieldName = (label, index) => {
    let fieldName = generateFieldName(label, index);
    let counter = 1;

    // If field name already exists, append counter until unique
    while (usedFieldNames.has(fieldName)) {
      fieldName = `${generateFieldName(label, index)}_${counter}`;
      counter++;
    }

    usedFieldNames.add(fieldName);
    return fieldName;
  };

  // Find all dash patterns (-------)
  const dashMatches = [...content.matchAll(PLACEHOLDER_PATTERNS.DASH)];
  dashMatches.forEach((match) => {
    const label = extractContextLabel(content, match.index);
    const id = `field_${placeholderIndex}`;
    placeholders.push({
      id,
      type: 'dash',
      original: match[0],
      position: match.index,
      label: label,
      fieldName: getUniqueFieldName(label, placeholderIndex),
    });
    placeholderIndex++;
  });

  // Find all underscore patterns (_______)
  const underscoreMatches = [...content.matchAll(PLACEHOLDER_PATTERNS.UNDERSCORE)];
  underscoreMatches.forEach((match) => {
    const label = extractContextLabel(content, match.index);
    const id = `field_${placeholderIndex}`;
    placeholders.push({
      id,
      type: 'underscore',
      original: match[0],
      position: match.index,
      label: label,
      fieldName: getUniqueFieldName(label, placeholderIndex),
    });
    placeholderIndex++;
  });

  // Find all dots patterns (........)
  const dotsMatches = [...content.matchAll(PLACEHOLDER_PATTERNS.DOTS)];
  dotsMatches.forEach((match) => {
    const label = extractContextLabel(content, match.index);
    const id = `field_${placeholderIndex}`;
    placeholders.push({
      id,
      type: 'dots',
      original: match[0],
      position: match.index,
      label: label,
      fieldName: getUniqueFieldName(label, placeholderIndex),
    });
    placeholderIndex++;
  });

  // Find {{fieldName}} patterns
  const braceMatches = [...content.matchAll(PLACEHOLDER_PATTERNS.DOUBLE_BRACE)];
  braceMatches.forEach((match) => {
    const id = `field_${placeholderIndex}`;
    const baseName = match[1].trim().replace(/\s+/g, '_').toLowerCase();
    let fieldName = baseName;
    let counter = 1;

    // Ensure uniqueness for brace patterns too
    while (usedFieldNames.has(fieldName)) {
      fieldName = `${baseName}_${counter}`;
      counter++;
    }
    usedFieldNames.add(fieldName);

    placeholders.push({
      id,
      type: 'brace',
      original: match[0],
      position: match.index,
      label: match[1].trim(),
      fieldName: fieldName,
    });
    placeholderIndex++;
  });

  // Sort by position
  return placeholders.sort((a, b) => a.position - b.position);
}

/**
 * Extract context label from surrounding text
 * @param {string} content - Full document content
 * @param {number} position - Position of the placeholder
 * @returns {string} Label extracted from context
 */
function extractContextLabel(content, position) {
  // Look backwards for label (e.g., "Name: _____" -> "Name")
  const before = content.substring(Math.max(0, position - 100), position);

  // Try to find label before colon or special Amharic characters (፡- is Amharic colon with dash)
  // Match the LAST occurrence of text before colon/dash pattern
  const colonMatch = before.match(/([^\n\r፡:,፣]+)(?:፡-|:-|፡|:)\s*$/);
  if (colonMatch) {
    let label = colonMatch[1].trim();

    // Clean up: take only the last meaningful part (after commas, punctuation)
    // This handles cases like "አድራሻ፡- ከተማ፡-አዲስ አበባ ፣ክ/ከተማ፡- ልደታ ፣ወረዳ ፡"
    const parts = label.split(/[፣,،]/); // Split by Amharic/Arabic/English comma
    if (parts.length > 1) {
      label = parts[parts.length - 1].trim();
    }

    // Remove any trailing numbers or special chars
    label = label.replace(/[\d\s]+$/, '').trim();

    return label || 'Field';
  }

  // Try to find Amharic or English words before placeholder
  // Support Unicode for Amharic characters (U+1200-U+137F is Ethiopic)
  const wordsMatch = before.match(/([\u1200-\u137FA-Za-z\s\/]+)\s*$/);
  if (wordsMatch) {
    let label = wordsMatch[1].trim();

    // Clean up trailing numbers
    label = label.replace(/[\d\s]+$/, '').trim();

    return label || 'Field';
  }

  return 'Field';
}

/**
 * Generate field name from label
 * @param {string} label - The field label
 * @param {number} index - Field index for uniqueness
 * @returns {string} camelCase field name
 */
function generateFieldName(label, index) {
  // Transliteration map for common Amharic words to English
  const amharicToEnglish = {
    'ስም': 'name',
    'አድራሻ': 'address',
    'ከተማ': 'city',
    'ክ/ከተማ': 'subcity',
    'ወረዳ': 'woreda',
    'የቤት ቁ': 'houseNumber',
    'ቀን': 'date',
    'ስልክ': 'phone',
    'ስ.ቁ': 'phoneNumber',
    'ፖ.ሣ.ቁ': 'poBox',
    'ኢሜል': 'email',
    'ኢሜይል': 'email',
    'ፊርማ': 'signature',
    'ሀላፊነት': 'responsibility',
    'ብር': 'amount',
    'ጊዜ': 'duration',
    'አባት ስም': 'fatherName',
    'አያት ስም': 'grandfatherName',
    'ዕድሜ': 'age',
    'ጾታ': 'gender',
  };

  // Check if label is in Amharic transliteration map
  const transliterated = amharicToEnglish[label.trim()];
  if (transliterated) {
    return `${transliterated}${index}`;
  }

  // For English labels, clean and convert to camelCase
  const cleaned = label.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  const words = cleaned.split(/\s+/).filter(w => w.length > 0);

  if (words.length === 0) return `field${index}`;

  const camelCase = words
    .map((word, i) =>
      i === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join('');

  return camelCase || `field${index}`;
}

/**
 * Replace placeholders in document with form values
 * @param {string} content - Original document content
 * @param {Array} placeholders - Array of placeholder objects
 * @param {Object} formValues - Form data values
 * @returns {string} Document with placeholders replaced
 */
export function replacePlaceholders(content, placeholders, formValues) {
  let result = content;
  let offset = 0;

  // Sort placeholders by position to maintain correct offsets
  const sortedPlaceholders = [...placeholders].sort((a, b) => a.position - b.position);

  sortedPlaceholders.forEach((placeholder) => {
    const value = formValues[placeholder.fieldName] || '';
    const adjustedPosition = placeholder.position + offset;

    // Calculate the replacement
    const replacement = value || placeholder.original;

    // Replace in the content
    result =
      result.substring(0, adjustedPosition) +
      replacement +
      result.substring(adjustedPosition + placeholder.original.length);

    // Update offset for next replacements
    offset += replacement.length - placeholder.original.length;
  });

  return result;
}

/**
 * Generate initial form values from placeholders
 * @param {Array} placeholders - Array of placeholder objects
 * @returns {Object} Initial form values object
 */
export function generateInitialValues(placeholders) {
  const initialValues = {};

  placeholders.forEach((placeholder) => {
    initialValues[placeholder.fieldName] = '';
  });

  return initialValues;
}

/**
 * Detect document formatting (bold, italic, etc.)
 * @param {string} html - HTML content
 * @returns {Array} Array of formatting spans
 */
export function detectFormatting(html) {
  const formattingSpans = [];

  // Detect bold
  const boldRegex = /<(strong|b)>(.*?)<\/(strong|b)>/gi;
  let match;
  while ((match = boldRegex.exec(html)) !== null) {
    formattingSpans.push({
      type: 'bold',
      text: match[2],
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  // Detect italic
  const italicRegex = /<(em|i)>(.*?)<\/(em|i)>/gi;
  while ((match = italicRegex.exec(html)) !== null) {
    formattingSpans.push({
      type: 'italic',
      text: match[2],
      start: match.index,
      end: match.index + match[0].length,
    });
  }

  return formattingSpans;
}

/**
 * Parse pasted content (handles both plain text and HTML)
 * @param {DataTransfer} dataTransfer - Clipboard data
 * @returns {Object} Parsed content with text and formatting
 */
export function parseClipboardContent(dataTransfer) {
  const html = dataTransfer.getData('text/html');
  const text = dataTransfer.getData('text/plain');

  if (html) {
    const formatting = detectFormatting(html);
    const cleanText = html.replace(/<[^>]*>/g, ''); // Strip HTML for placeholder detection
    return {
      originalHtml: html,
      text: text || cleanText,
      hasFormatting: true,
      formatting,
    };
  }

  return {
    originalHtml: null,
    text,
    hasFormatting: false,
    formatting: [],
  };
}
