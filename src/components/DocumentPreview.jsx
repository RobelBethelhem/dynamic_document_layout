import React from 'react';
import { replacePlaceholders } from '../utils/documentParser';
import { exportToWordWithFormatting } from '../utils/wordExport';

const DocumentPreview = ({ documentData, formValues }) => {
  if (!documentData) {
    return (
      <div className="document-preview" style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: '#999' }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>📄</div>
          <h3 style={{ fontSize: '18px', marginBottom: '10px', color: '#666' }}>No Document Loaded</h3>
          <p style={{ fontSize: '14px' }}>Paste a document in the editor to see the live preview</p>
        </div>
      </div>
    );
  }

  const processedContent = replacePlaceholders(
    documentData.content,
    documentData.placeholders,
    formValues || {}
  );

  // Render with preserved formatting
  const renderFormattedContent = () => {
    const lines = processedContent.split('\n');

    return lines.map((line, index) => {
      // Skip empty lines but preserve spacing
      if (!line.trim()) {
        return <div key={index} style={{ height: '10px' }}>&nbsp;</div>;
      }

      // Skip lines that are just horizontal separators (long dashes, underscores, or equals)
      const isHorizontalLine = /^[\-_=]{10,}$/.test(line.trim());
      if (isHorizontalLine) {
        return null; // Don't render horizontal separator lines
      }

      // Detect if line is a heading (all caps, specific patterns, or Amharic headings)
      const isMainHeading = (line === line.toUpperCase() && line.length < 100 && line.length > 5) || /^አንቀጽ\s+\d+/.test(line);
      const isArticleHeading = /^ARTICLE\s+\d+:/i.test(line) || /^አንቀጽ\s+\d+/.test(line);
      const isNumberedSection = /^\d+\.\d+/.test(line) || /^\d+\./.test(line);

      // Check if line contains filled values (highlighted)
      const hasFilledValue = documentData.placeholders.some(
        (p) => formValues[p.fieldName] && line.includes(formValues[p.fieldName])
      );

      if (isMainHeading) {
        return (
          <h1 key={index} style={{
            fontSize: '20px',
            fontWeight: 'bold',
            textAlign: 'center',
            margin: '20px 0',
            textTransform: 'uppercase',
          }}>
            {line}
          </h1>
        );
      }

      if (isArticleHeading) {
        return (
          <h2 key={index} style={{
            fontSize: '16px',
            fontWeight: 'bold',
            margin: '20px 0 10px 0',
            textDecoration: 'underline',
          }}>
            {line}
          </h2>
        );
      }

      if (isNumberedSection) {
        return (
          <p key={index} style={{
            fontSize: '14px',
            margin: '10px 0',
            fontWeight: '600',
          }}>
            {renderLineWithHighlights(line)}
          </p>
        );
      }

      // Regular paragraph
      return (
        <p key={index} style={{
          fontSize: '14px',
          margin: '8px 0',
          textAlign: 'left',
          lineHeight: '1.8',
          whiteSpace: 'pre-wrap', // Preserve spaces and formatting
        }}>
          {renderLineWithHighlights(line)}
        </p>
      );
    });
  };

  const renderLineWithHighlights = (line) => {
    let result = line;
    const parts = [];
    let lastIndex = 0;

    // Find and highlight filled values
    documentData.placeholders.forEach((placeholder) => {
      const value = formValues[placeholder.fieldName];

      if (value && result.includes(value)) {
        const index = result.indexOf(value);

        if (index > lastIndex) {
          // Add text before the value
          parts.push(
            <span key={`text-${lastIndex}`}>
              {result.substring(lastIndex, index)}
            </span>
          );
        }

        // Add highlighted value
        parts.push(
          <span
            key={`value-${placeholder.id}`}
            className="dynamic-field filled"
            style={{
              display: 'inline',
              borderBottom: '2px solid #333',
              fontWeight: '600',
              color: '#000',
            }}
          >
            {value}
          </span>
        );

        lastIndex = index + value.length;
      }
    });

    // Add remaining text
    if (lastIndex < result.length) {
      parts.push(
        <span key={`text-${lastIndex}`}>
          {result.substring(lastIndex)}
        </span>
      );
    }

    return parts.length > 0 ? parts : result;
  };

  const placeholderStats = {
    total: documentData.placeholders.length,
    filled: documentData.placeholders.filter(p => formValues[p.fieldName]).length,
    empty: documentData.placeholders.filter(p => !formValues[p.fieldName]).length,
  };

  return (
    <div>
      <div style={{
        background: 'white',
        padding: '15px 20px',
        borderRadius: '10px 10px 0 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '2px solid #e0e0e0',
      }}>
        <div>
          <h3 style={{ fontSize: '16px', margin: 0, marginBottom: '5px' }}>Live Document Preview</h3>
          <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>
            {placeholderStats.filled} of {placeholderStats.total} fields filled
            {placeholderStats.empty > 0 && (
              <span style={{ color: '#ff9800', marginLeft: '10px' }}>
                ({placeholderStats.empty} remaining)
              </span>
            )}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="icon-btn"
            onClick={() => window.print()}
            title="Print Document"
          >
            🖨️ Print
          </button>
          <button
            className="icon-btn"
            onClick={async () => {
              const filename = 'document.docx';
              const result = await exportToWordWithFormatting(
                processedContent,
                documentData.placeholders,
                formValues,
                filename
              );

              if (!result.success) {
                alert('Failed to export document: ' + result.error);
              }
            }}
            title="Download as Word Document"
          >
            💾 Download Word
          </button>
          <button
            className="icon-btn"
            onClick={() => {
              const blob = new Blob([processedContent], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'document.txt';
              a.click();
              URL.revokeObjectURL(url);
            }}
            title="Download as Text"
            style={{ fontSize: '11px' }}
          >
            📝 TXT
          </button>
        </div>
      </div>

      <div className="document-preview" style={{ borderRadius: '0 0 10px 10px' }}>
        {renderFormattedContent()}

        {placeholderStats.empty > 0 && (
          <div style={{
            marginTop: '40px',
            padding: '20px',
            background: '#fff3cd',
            borderRadius: '6px',
            border: '1px solid #ffc107',
          }}>
            <h4 style={{ fontSize: '14px', color: '#856404', margin: '0 0 10px 0' }}>
              📝 Incomplete Fields ({placeholderStats.empty})
            </h4>
            <ul style={{ margin: '0', paddingLeft: '20px', color: '#856404', fontSize: '12px' }}>
              {documentData.placeholders
                .filter(p => !formValues[p.fieldName])
                .map(p => (
                  <li key={p.id}>{p.label}</li>
                ))
              }
            </ul>
          </div>
        )}

        {placeholderStats.filled === placeholderStats.total && placeholderStats.total > 0 && (
          <div style={{
            marginTop: '40px',
            padding: '20px',
            background: '#e8f5e9',
            borderRadius: '6px',
            border: '1px solid #4caf50',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>✅</div>
            <h4 style={{ fontSize: '14px', color: '#2e7d32', margin: '0' }}>
              Document Complete!
            </h4>
            <p style={{ fontSize: '12px', color: '#2e7d32', margin: '5px 0 0 0' }}>
              All fields have been filled. Ready to print or download.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentPreview;
