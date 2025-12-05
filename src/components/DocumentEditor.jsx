import React, { useState, useRef } from 'react';
import { extractPlaceholders, parseClipboardContent } from '../utils/documentParser';
import RichTextEditor from './RichTextEditor';

const DocumentEditor = ({ onDocumentParsed }) => {
  const [documentContent, setDocumentContent] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [isEditing, setIsEditing] = useState(true);
  const [useRichText, setUseRichText] = useState(false);
  const editorRef = useRef(null);

  const handlePaste = (e) => {
    e.preventDefault();

    const clipboardData = e.clipboardData || window.clipboardData;
    const parsed = parseClipboardContent(clipboardData);

    setDocumentContent(parsed.text);

    // Auto-detect placeholders after paste
    setTimeout(() => {
      handleDetectPlaceholders(parsed.text);
    }, 100);
  };

  const handleDetectPlaceholders = () => {
    let content = documentContent;

    // If using rich text editor, extract plain text from HTML
    if (useRichText && htmlContent) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = htmlContent;
      content = tempDiv.textContent || tempDiv.innerText || '';
    }

    if (!content.trim()) {
      alert('Please paste or enter document content first!');
      return;
    }

    const placeholders = extractPlaceholders(content);

    if (placeholders.length === 0) {
      alert('No placeholders detected! Use patterns like _______, ........, or {{fieldName}}');
      return;
    }

    // Send parsed data to parent with HTML content if available
    onDocumentParsed({
      content,
      placeholders,
      htmlContent: useRichText ? htmlContent : null,
    });

    setIsEditing(false);
  };

  const handleReset = () => {
    setDocumentContent('');
    setIsEditing(true);
    onDocumentParsed(null);
  };

  const loadSampleDocument = () => {
    const sample = `BANK GUARANTEE ISSUANCE CONTRACT

Contract No: _____________    Date: _____________

PARTIES TO THE AGREEMENT

This Bank Guarantee Issuance Contract (hereinafter referred to as the "Agreement") is entered into on ............... by and between:

1. THE BANK:
   Name: .................................
   Address: .................................
   Registration Number: .................................
   Represented by: .................................
   Position: .................................
   (hereinafter referred to as the "Bank" or "Guarantor")

AND

2. THE APPLICANT:
   Name: .................................
   Address: .................................
   Registration Number: .................................
   Represented by: .................................
   Position: .................................
   (hereinafter referred to as the "Applicant" or "Client")

RECITALS

WHEREAS, the Applicant has requested the Bank to issue a Bank Guarantee in favor of ................... (hereinafter referred to as the "Beneficiary") for the purpose of .................................;

AND WHEREAS, the Bank has agreed to issue such Bank Guarantee subject to the terms and conditions set forth in this Agreement;

NOW, THEREFORE, in consideration of the mutual covenants and agreements hereinafter set forth, the parties agree as follows:

ARTICLE 1: GUARANTEE DETAILS

1.1 Guarantee Amount: The Bank shall issue a Bank Guarantee for an amount of ................... (.........................) in currency .........

1.2 Beneficiary: The Bank Guarantee shall be issued in favor of:
    Name: .................................
    Address: .................................

1.3 Validity Period: The Bank Guarantee shall be valid from ............... to ...............

1.4 Type of Guarantee: This is a ................... Guarantee.

ARTICLE 2: TERMS AND CONDITIONS

2.1 Issuance Fee: The Applicant shall pay to the Bank an issuance fee of ................... plus applicable taxes upon execution of this Agreement.

2.2 Commission: The Applicant agrees to pay a commission of ...........% per annum on the guaranteed amount, payable .................................

2.3 Collateral: As security for the obligations under this Agreement, the Applicant shall provide the following collateral:
    .................................................................................................

2.4 Indemnity: The Applicant hereby agrees to indemnify and hold harmless the Bank from and against all claims, demands, liabilities, costs, and expenses arising from or in connection with the issuance of the Bank Guarantee.

ARTICLE 3: GOVERNING LAW AND DISPUTE RESOLUTION

3.1 Governing Law: This Agreement shall be governed by and construed in accordance with the laws of .................................

3.2 Dispute Resolution: Any disputes arising from or in connection with this Agreement shall be resolved through .................................

IN WITNESS WHEREOF, the parties hereto have executed this Agreement on the date first above written.

FOR THE BANK                           FOR THE APPLICANT

Name: .................                Name: .................
Position: .................            Position: .................
Date: .................                Date: .................`;

    setDocumentContent(sample);
  };

  return (
    <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '18px', margin: 0, marginBottom: '5px' }}>
            {isEditing ? 'Paste Your Document' : 'Document Loaded'}
          </h2>
          <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
            {isEditing
              ? 'Paste any Word document with placeholders (........, _______, {{field}})'
              : `${documentContent.split('\n').length} lines, ready to generate form fields`
            }
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {isEditing && (
            <>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }}>
                <input
                  type="checkbox"
                  checked={useRichText}
                  onChange={(e) => setUseRichText(e.target.checked)}
                />
                Rich Text Mode
              </label>
              <button className="btn btn-secondary" onClick={loadSampleDocument}>
                Load Sample
              </button>
              <button className="btn btn-primary" onClick={() => handleDetectPlaceholders()}>
                Detect Fields
              </button>
            </>
          )}
          {!isEditing && (
            <button className="btn btn-secondary" onClick={handleReset}>
              Edit Document
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <>
          {useRichText ? (
            <div style={{ marginBottom: '15px' }}>
              <div style={{ marginBottom: '10px', padding: '12px', background: '#e8f5e9', borderRadius: '6px', border: '1px solid #4caf50' }}>
                <h4 style={{ fontSize: '13px', margin: '0 0 8px 0', color: '#2e7d32' }}>
                  🎨 Rich Text Editor Mode
                </h4>
                <p style={{ fontSize: '12px', color: '#2e7d32', margin: 0 }}>
                  Use the toolbar to format your document with bold, italic, colors, alignment, and more!
                </p>
              </div>
              <RichTextEditor
                value={htmlContent}
                onChange={(content) => {
                  setHtmlContent(content);
                  const tempDiv = document.createElement('div');
                  tempDiv.innerHTML = content;
                  setDocumentContent(tempDiv.textContent || tempDiv.innerText || '');
                }}
                placeholder="Type or paste your document here. Use the toolbar above for formatting (Bold, Italic, Colors, Alignment, etc.)"
              />
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '15px', padding: '12px', background: '#e3f2fd', borderRadius: '6px', border: '1px solid #2196f3' }}>
                <h4 style={{ fontSize: '13px', margin: '0 0 8px 0', color: '#1976d2' }}>
                  Supported Placeholder Patterns:
                </h4>
                <ul style={{ fontSize: '12px', color: '#1565c0', margin: '0 0 0 20px', lineHeight: '1.8' }}>
                  <li><code>-------</code> - Dash pattern (3 or more) ✨ Perfect for Amharic!</li>
                  <li><code>_______</code> - Underscore pattern (3 or more)</li>
                  <li><code>...........</code> - Dots pattern (3 or more)</li>
                  <li><code>&#123;&#123;fieldName&#125;&#125;</code> - Named fields with double braces</li>
                </ul>
                <p style={{ fontSize: '11px', color: '#1976d2', margin: '8px 0 0 0', fontStyle: 'italic' }}>
                  ✅ Supports Amharic (አማርኛ) and all Unicode characters!
                </p>
              </div>

              <textarea
                ref={editorRef}
                value={documentContent}
                onChange={(e) => setDocumentContent(e.target.value)}
                onPaste={handlePaste}
                placeholder="Paste your Word document here...

Example (English):
Contract Number: -------------
Date: .................
Party Name: {{partyName}}

Example (Amharic - አማርኛ):
ስም፡- -------------
አድራሻ፡- .................
ቀን፡ -------------

The system will automatically detect these patterns and create form fields!"
                style={{
                  width: '100%',
                  minHeight: '400px',
                  padding: '15px',
                  border: '2px dashed #ddd',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontFamily: 'Consolas, monospace',
                  lineHeight: '1.6',
                  resize: 'vertical',
                }}
              />

              <div style={{ marginTop: '15px', fontSize: '12px', color: '#999' }}>
                {documentContent.length} characters | {documentContent.split('\n').length} lines
              </div>
            </>
          )}
        </>
      ) : (
        <div style={{
          padding: '20px',
          background: '#f9f9f9',
          borderRadius: '6px',
          border: '1px solid #e0e0e0',
          maxHeight: '400px',
          overflow: 'auto',
          fontSize: '13px',
          fontFamily: 'Consolas, monospace',
          lineHeight: '1.6',
          whiteSpace: 'pre-wrap',
        }}>
          {documentContent}
        </div>
      )}
    </div>
  );
};

export default DocumentEditor;
