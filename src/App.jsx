import React, { useState } from 'react';
import DocumentEditor from './components/DocumentEditor';
import DynamicForm from './components/DynamicForm';
import DocumentPreview from './components/DocumentPreview';

function App() {
  const [activeTab, setActiveTab] = useState('editor');
  const [documentData, setDocumentData] = useState(null);
  const [formValues, setFormValues] = useState({});

  const handleDocumentParsed = (data) => {
    setDocumentData(data);
    if (data && data.placeholders.length > 0) {
      setActiveTab('form');
    }
  };

  const handleFormChange = (values) => {
    setFormValues(values);
  };

  return (
    <div className="container">
      <div className="app-header">
        <h1>Sample Document</h1>
        
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'editor' ? 'active' : ''}`}
          onClick={() => setActiveTab('editor')}
        >
          📝 Document Editor
        </button>
        <button
          className={`tab ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
          disabled={!documentData}
        >
          📋 Auto-Generated Form
          {documentData && (
            <span style={{ marginLeft: '5px', fontSize: '11px', background: '#667eea', color: 'white', padding: '2px 6px', borderRadius: '10px' }}>
              {documentData.placeholders.length}
            </span>
          )}
        </button>
        <button
          className={`tab ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
          disabled={!documentData}
        >
          👁️ Live Preview
        </button>
      </div>

      <div className="main-content">
        {activeTab === 'editor' && (
          <div style={{ gridColumn: '1 / -1' }}>
            <DocumentEditor onDocumentParsed={handleDocumentParsed} />
          </div>
        )}

        {activeTab === 'form' && documentData && (
          <>
            <DynamicForm
              placeholders={documentData.placeholders}
              onFormChange={handleFormChange}
            />
            <DocumentPreview
              documentData={documentData}
              formValues={formValues}
            />
          </>
        )}

        {activeTab === 'preview' && documentData && (
          <div style={{ gridColumn: '1 / -1' }}>
            <DocumentPreview
              documentData={documentData}
              formValues={formValues}
            />
          </div>
        )}
      </div>

      <div style={{ marginTop: '30px', padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#667eea' }}>
          ✨ Revolutionary Features
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '6px' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#333' }}>
              📄 Paste Any Document
            </h4>
            <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
              Copy-paste from Word, Google Docs, or any text editor. Works with ANY document format!
            </p>
          </div>
          <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '6px' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#333' }}>
              🔍 Auto-Detect Placeholders
            </h4>
            <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
              Automatically finds _______, ........., and named fields. No manual setup needed!
            </p>
          </div>
          <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '6px' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#333' }}>
              🎯 Dynamic Form Generation
            </h4>
            <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
              Forms are created automatically from placeholders. Smart field type detection included!
            </p>
          </div>
          <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '6px' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#333' }}>
              ⚡ Real-time Mapping
            </h4>
            <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
              Watch placeholders transform into values instantly. Dashed lines become filled fields!
            </p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '10px', color: 'white' }}>
        <h4 style={{ fontSize: '14px', marginBottom: '12px', margin: 0 }}>
          🎓 How It Works (3 Simple Steps):
        </h4>
        <ol style={{ fontSize: '13px', marginLeft: '20px', lineHeight: '2', marginBottom: 0 }}>
          <li>
            <strong>Paste Your Document:</strong> Copy any Word document with placeholders like _______ or ...........
          </li>
          <li>
            <strong>Auto-Generate Form:</strong> System detects all placeholders and creates input fields automatically
          </li>
          <li>
            <strong>Fill & Export:</strong> Fill the form, watch live preview update, then print or download!
          </li>
        </ol>
      </div>

      <div style={{ marginTop: '20px', padding: '15px', background: '#e3f2fd', borderRadius: '6px', border: '1px solid #2196f3' }}>
        <h4 style={{ fontSize: '13px', marginBottom: '8px', color: '#1976d2' }}>
          💡 Pro Tips:
        </h4>
        <ul style={{ fontSize: '12px', color: '#1565c0', marginLeft: '20px', lineHeight: '1.8', marginBottom: 0 }}>
          <li>Use consistent placeholder patterns (all dots or all underscores) for best results</li>
          <li>Named fields like &#123;&#123;contractNumber&#125;&#125; give better form labels</li>
          <li>Click "Load Sample" to see a Bank Guarantee contract example</li>
          <li>The system preserves document formatting (headings, paragraphs, etc.)</li>
          <li>Works 100% client-side - your documents never leave your browser!</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
