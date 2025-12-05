import React, { useState } from 'react';

const DynamicFormBuilder = ({ onFieldsUpdate, initialFields = [] }) => {
  const [fields, setFields] = useState(initialFields);
  const [newField, setNewField] = useState({
    name: '',
    label: '',
    type: 'text',
    placeholder: ''
  });

  const addField = () => {
    if (newField.name && newField.label) {
      const updatedFields = [...fields, { ...newField, id: Date.now() }];
      setFields(updatedFields);
      onFieldsUpdate(updatedFields);
      setNewField({ name: '', label: '', type: 'text', placeholder: '' });
    }
  };

  const removeField = (id) => {
    const updatedFields = fields.filter(field => field.id !== id);
    setFields(updatedFields);
    onFieldsUpdate(updatedFields);
  };

  return (
    <div className="field-mapper">
      <h3>Dynamic Form Builder</h3>

      <div className="form-group">
        <label>Field Name (camelCase)</label>
        <input
          type="text"
          value={newField.name}
          onChange={(e) => setNewField({ ...newField, name: e.target.value })}
          placeholder="e.g., customerName"
        />
      </div>

      <div className="form-group">
        <label>Field Label</label>
        <input
          type="text"
          value={newField.label}
          onChange={(e) => setNewField({ ...newField, label: e.target.value })}
          placeholder="e.g., Customer Name"
        />
      </div>

      <div className="form-group">
        <label>Field Type</label>
        <select
          value={newField.type}
          onChange={(e) => setNewField({ ...newField, type: e.target.value })}
        >
          <option value="text">Text</option>
          <option value="email">Email</option>
          <option value="number">Number</option>
          <option value="date">Date</option>
          <option value="textarea">Textarea</option>
        </select>
      </div>

      <div className="form-group">
        <label>Placeholder</label>
        <input
          type="text"
          value={newField.placeholder}
          onChange={(e) => setNewField({ ...newField, placeholder: e.target.value })}
          placeholder="e.g., Enter customer name"
        />
      </div>

      <button className="btn btn-primary" onClick={addField} style={{ width: '100%' }}>
        Add Field
      </button>

      {fields.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4 style={{ fontSize: '13px', marginBottom: '10px' }}>Added Fields:</h4>
          <div className="field-list">
            {fields.map((field) => (
              <div key={field.id} className="field-item">
                <div>
                  <div className="field-name">{field.label}</div>
                  <div style={{ fontSize: '11px', color: '#999' }}>{field.name} ({field.type})</div>
                </div>
                <button
                  onClick={() => removeField(field.id)}
                  style={{
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicFormBuilder;
