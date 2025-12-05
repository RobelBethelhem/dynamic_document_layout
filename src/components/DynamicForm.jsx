import React from 'react';
import { useFormik } from 'formik';
import { generateInitialValues } from '../utils/documentParser';

const DynamicForm = ({ placeholders, onFormChange }) => {
  const initialValues = generateInitialValues(placeholders);

  const formik = useFormik({
    initialValues,
    onSubmit: (values) => {
      console.log('Form submitted:', values);
    },
  });

  React.useEffect(() => {
    onFormChange(formik.values);
  }, [formik.values, onFormChange]);

  const getFieldType = (label) => {
    const lowerLabel = label.toLowerCase();

    if (lowerLabel.includes('email')) return 'email';
    if (lowerLabel.includes('date')) return 'date';
    if (lowerLabel.includes('phone') || lowerLabel.includes('number') || lowerLabel.includes('amount')) return 'text';
    if (lowerLabel.includes('address') || lowerLabel.includes('description') || lowerLabel.includes('purpose')) return 'textarea';

    return 'text';
  };

  const renderField = (placeholder) => {
    const fieldType = getFieldType(placeholder.label);
    const fieldId = placeholder.fieldName;

    return (
      <div className="form-group" key={placeholder.id}>
        <label htmlFor={fieldId}>
          {placeholder.label}
          <span style={{ fontSize: '11px', color: '#999', marginLeft: '8px' }}>
            ({placeholder.type} pattern)
          </span>
        </label>

        {fieldType === 'textarea' ? (
          <textarea
            id={fieldId}
            name={fieldId}
            placeholder={`Enter ${placeholder.label.toLowerCase()}`}
            onChange={formik.handleChange}
            value={formik.values[fieldId] || ''}
            rows={3}
          />
        ) : (
          <input
            id={fieldId}
            name={fieldId}
            type={fieldType}
            placeholder={`Enter ${placeholder.label.toLowerCase()}`}
            onChange={formik.handleChange}
            value={formik.values[fieldId] || ''}
          />
        )}

        <small style={{ color: '#999', fontSize: '11px' }}>
          Field name: <code>{fieldId}</code>
        </small>
      </div>
    );
  };

  const fillSampleData = () => {
    const sampleValues = {};

    placeholders.forEach((placeholder) => {
      const label = placeholder.label.toLowerCase();

      // Smart sample data based on field label
      if (label.includes('contract') && label.includes('no')) {
        sampleValues[placeholder.fieldName] = 'BG-2025-12345';
      } else if (label.includes('date')) {
        sampleValues[placeholder.fieldName] = '2025-01-15';
      } else if (label.includes('bank') && label.includes('name')) {
        sampleValues[placeholder.fieldName] = 'National Bank of Commerce';
      } else if (label.includes('bank') && label.includes('address')) {
        sampleValues[placeholder.fieldName] = '123 Financial District, New York, NY 10004';
      } else if (label.includes('registration')) {
        sampleValues[placeholder.fieldName] = 'REG-12345-NY';
      } else if (label.includes('represented')) {
        sampleValues[placeholder.fieldName] = 'John Michael Doe';
      } else if (label.includes('position')) {
        sampleValues[placeholder.fieldName] = 'Senior Manager';
      } else if (label.includes('applicant') && label.includes('name')) {
        sampleValues[placeholder.fieldName] = 'ABC Construction Corporation Ltd.';
      } else if (label.includes('applicant') && label.includes('address')) {
        sampleValues[placeholder.fieldName] = '456 Business Avenue, Brooklyn, NY 11201';
      } else if (label.includes('beneficiary') && label.includes('name')) {
        sampleValues[placeholder.fieldName] = 'Department of Public Works';
      } else if (label.includes('beneficiary') && label.includes('address')) {
        sampleValues[placeholder.fieldName] = '789 Government Complex, Manhattan, NY 10007';
      } else if (label.includes('purpose')) {
        sampleValues[placeholder.fieldName] = 'Performance of Highway Construction Contract No. PC-2025-100';
      } else if (label.includes('amount')) {
        sampleValues[placeholder.fieldName] = '1,000,000.00';
      } else if (label.includes('currency')) {
        sampleValues[placeholder.fieldName] = 'USD';
      } else if (label.includes('type') && label.includes('guarantee')) {
        sampleValues[placeholder.fieldName] = 'Performance';
      } else if (label.includes('fee')) {
        sampleValues[placeholder.fieldName] = '5,000.00';
      } else if (label.includes('commission') || label.includes('%')) {
        sampleValues[placeholder.fieldName] = '2.5';
      } else if (label.includes('collateral')) {
        sampleValues[placeholder.fieldName] = 'Fixed deposit receipt for USD 1,200,000 (Receipt No. FD-2025-9876)';
      } else if (label.includes('law')) {
        sampleValues[placeholder.fieldName] = 'State of New York, United States of America';
      } else if (label.includes('dispute')) {
        sampleValues[placeholder.fieldName] = 'arbitration under ICC Rules';
      } else {
        sampleValues[placeholder.fieldName] = `Sample ${placeholder.label}`;
      }
    });

    formik.setValues(sampleValues);
  };

  const clearForm = () => {
    formik.resetForm();
  };

  if (!placeholders || placeholders.length === 0) {
    return (
      <div className="form-panel">
        <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
          <p>No fields detected yet.</p>
          <p style={{ fontSize: '13px' }}>Paste a document to generate form fields automatically.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>
          Auto-Generated Form
          <span style={{ fontSize: '14px', color: '#667eea', fontWeight: 'normal', marginLeft: '10px' }}>
            ({placeholders.length} fields)
          </span>
        </h2>
      </div>

      <div style={{ marginBottom: '20px', padding: '12px', background: '#e8f5e9', borderRadius: '6px', border: '1px solid #4caf50' }}>
        <p style={{ fontSize: '12px', color: '#2e7d32', margin: 0 }}>
          Form fields automatically generated from document placeholders. Fill them to see the document update!
        </p>
      </div>

      <form onSubmit={formik.handleSubmit}>
        {placeholders.map((placeholder) => renderField(placeholder))}

        <div className="button-group" style={{ marginTop: '25px' }}>
          <button type="button" className="btn btn-secondary" onClick={clearForm}>
            Clear All
          </button>
          <button type="button" className="btn btn-primary" onClick={fillSampleData}>
            Fill Sample Data
          </button>
        </div>
      </form>

      <div className="field-mapper" style={{ marginTop: '25px' }}>
        <h3>Filled Fields ({Object.values(formik.values).filter(v => v).length}/{placeholders.length})</h3>
        <div className="field-list">
          {placeholders.map((placeholder) => (
            <div key={placeholder.id} className="field-item">
              <span className="field-name">{placeholder.label}</span>
              <span className={`field-value ${formik.values[placeholder.fieldName] ? 'has-value' : ''}`}>
                {formik.values[placeholder.fieldName]
                  ? formik.values[placeholder.fieldName].toString().substring(0, 30) +
                    (formik.values[placeholder.fieldName].toString().length > 30 ? '...' : '')
                  : 'Empty'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DynamicForm;
