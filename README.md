# 🚀 Universal Document Layout System

A revolutionary React application that works with **ANY document**! Simply paste your Word document with placeholders, and the system automatically generates forms and manages data flow. Built with Formik for robust form handling.

## 🎯 Core Concept

**The Problem:** Traditional form systems require manual setup for each document type, making them inflexible and time-consuming.

**Our Solution:** Paste ANY document with placeholders (like `_______` or `...........`), and the system:
1. **Automatically detects** all placeholder patterns
2. **Dynamically generates** form fields with smart labels
3. **Maps data in real-time** from form to document
4. **Preserves formatting** and layout perfectly

## ✨ Revolutionary Features

### 1. Paste Any Document
- Copy-paste from Word, Google Docs, or any text editor
- Works with **ANY document format** - contracts, forms, letters, certificates
- No manual field configuration needed
- 100% client-side processing (documents never leave your browser)

### 2. Automatic Placeholder Detection
- Detects multiple placeholder patterns:
  - `_______` (underscores, 3 or more)
  - `...........` (dots, 3 or more)
  - `{{fieldName}}` (named fields with double braces)
- Smart context-aware labeling (e.g., "Name: _____" → field label: "Name")
- Automatic field type detection (email, date, number, textarea)

### 3. Dynamic Form Generation
- Forms created automatically from detected placeholders
- No hardcoded fields - everything is dynamic
- Smart sample data generation based on field labels
- Field mapping status tracker shows completion progress

### 4. Real-time Document Mapping
- Live preview updates as you type
- Empty placeholders remain visible as dashed lines
- Filled values display with solid underlines
- Smooth animations for state transitions

### 5. Format Preservation
- Maintains document structure (headings, paragraphs, lists)
- Preserves text formatting (bold, italic, etc.)
- Professional typography and spacing
- Print-ready output

### 6. Universal Compatibility
- Works with contracts, agreements, certificates, forms
- Bank guarantees, NDAs, employment letters, invoices
- Any document type with placeholders
- Truly paperless solution

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

### Quick Start (3 Steps)

1. **Paste Your Document**
   - Click "📝 Document Editor" tab
   - Paste your Word document (or click "Load Sample" for demo)
   - Click "Detect Fields" to parse placeholders

2. **Fill the Auto-Generated Form**
   - System automatically switches to "📋 Auto-Generated Form" tab
   - See all detected fields with smart labels
   - Fill manually or click "Fill Sample Data" for demo

3. **View & Export**
   - Watch "👁️ Live Preview" update in real-time
   - Empty placeholders shown as original patterns
   - Filled values appear with solid underlines
   - Print or Download when complete

### Example Document Format

```
CONTRACT AGREEMENT

Contract Number: _____________    Date: .................

Party Name: {{partyName}}
Address: .................................
Phone: _____________

This agreement is made between ................... and ...................
for the purpose of .........................................................

Amount: _____________
Currency: .........

Signature: _____________    Date: .................
```

The system will detect 9 fields and auto-generate a form!

## Technical Details

### Technologies Used
- **React 18**: Modern UI framework
- **Formik**: Form state management and validation
- **Yup**: Schema validation
- **Vite**: Fast build tool and dev server

### Component Structure

```
src/
├── App.jsx                          # Main application with tab navigation
├── components/
│   ├── DocumentEditor.jsx          # Paste area & placeholder detection
│   ├── DynamicForm.jsx             # Auto-generated Formik form
│   └── DocumentPreview.jsx         # Live document preview with mapping
├── utils/
│   └── documentParser.js           # Placeholder detection & replacement engine
├── main.jsx                        # React entry point
└── index.css                       # Styling
```

### Key Features Implementation

#### 1. Document Parser (`utils/documentParser.js`)

Detects placeholders using regex patterns:

```javascript
const PLACEHOLDER_PATTERNS = {
  UNDERSCORE: /_{3,}/g,           // _______
  DOTS: /\.{3,}/g,                // .........
  DOUBLE_BRACE: /\{\{([^}]+)\}\}/g, // {{fieldName}}
};

// Extracts placeholders with context-aware labels
extractPlaceholders(content) → [{ id, type, label, fieldName, position }]
```

#### 2. Dynamic Form Generation

```javascript
// Automatically generates initial values from placeholders
const initialValues = generateInitialValues(placeholders);

// Formik handles form state
const formik = useFormik({
  initialValues,
  onSubmit: (values) => { /* handle */ }
});
```

#### 3. Real-time Replacement

```javascript
// Replaces placeholders with form values
replacePlaceholders(documentContent, placeholders, formValues)
  → processed document with filled values
```

#### 4. Smart Field Type Detection

- "email" in label → email input
- "date" in label → date input
- "address" or "description" → textarea
- Default → text input

## Use Cases

This system works with ANY document type:

### Business Documents
- **Contracts & Agreements**: Employment, service, partnership, lease
- **Legal Documents**: NDAs, power of attorney, affidavits
- **Financial Documents**: Invoices, purchase orders, payment receipts
- **HR Documents**: Offer letters, termination letters, appraisals

### Government & Official
- **Certificates**: Birth, marriage, completion certificates
- **Applications**: Visa, permit, license applications
- **Declarations**: Tax declarations, affidavits, statements

### Banking & Finance
- **Bank Guarantees**: Performance, bid, advance payment
- **Loan Documents**: Applications, agreements, promissory notes
- **Letters of Credit**: Import/export documentation

### Academic
- **Certificates**: Course completion, participation
- **Applications**: Admission, scholarship, internship
- **Letters**: Recommendation, verification

**The key**: Any document with placeholder patterns works instantly!

## Customization

### Adding New Placeholder Patterns

Edit `src/utils/documentParser.js`:

```javascript
export const PLACEHOLDER_PATTERNS = {
  UNDERSCORE: /_{3,}/g,
  DOTS: /\.{3,}/g,
  DOUBLE_BRACE: /\{\{([^}]+)\}\}/g,
  // Add your custom pattern:
  CUSTOM: /\[\[([^\]]+)\]\]/g,  // [[fieldName]]
};
```

Then update `extractPlaceholders()` to handle the new pattern.

### Customizing Field Type Detection

Edit `src/components/DynamicForm.jsx`:

```javascript
const getFieldType = (label) => {
  const lowerLabel = label.toLowerCase();

  // Add your custom detection logic
  if (lowerLabel.includes('salary')) return 'number';
  if (lowerLabel.includes('website')) return 'url';

  // ... existing logic
};
```

### Styling

Key CSS classes in `src/index.css`:
- `.dynamic-field` - Placeholder styling
- `.dynamic-field.filled` - Filled value styling
- `.document-preview` - Document container
- `.form-panel` - Form sidebar styling

### Adding Sample Data Logic

Edit `src/components/DynamicForm.jsx` in the `fillSampleData()` function to customize intelligent sample data generation based on field labels.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Why This Approach is Revolutionary

### Traditional Systems
- ❌ Hardcoded fields for each document type
- ❌ Manual configuration required
- ❌ Inflexible and time-consuming
- ❌ Need developer for every new document

### Our Universal System
- ✅ Works with ANY document instantly
- ✅ Zero configuration needed
- ✅ Paste → Detect → Fill → Export
- ✅ Non-technical users can add documents
- ✅ Truly paperless and scalable

## Security & Privacy

- 100% client-side processing
- No server uploads
- Documents never leave your browser
- All data stays local
- No external dependencies for document processing

## Credits

Built with React, Formik, and modern web technologies.
Designed by UltraThink for universal document automation.

## Future Enhancements

Potential additions:
- [ ] Rich text editor with formatting tools
- [ ] Multi-page document support
- [ ] PDF export with formatting
- [ ] Template library
- [ ] Conditional fields based on other values
- [ ] Data validation rules
- [ ] Export to multiple formats (DOCX, PDF, HTML)
- [ ] Cloud storage integration (optional)
- [ ] Batch processing for multiple documents
