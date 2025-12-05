import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const FormPanel = ({ onFormChange, initialValues, customFields = [] }) => {
  const defaultInitialValues = {
    contractNumber: '',
    contractDate: '',
    bankName: '',
    bankAddress: '',
    bankRegistration: '',
    bankRepresentative: '',
    bankRepPosition: '',
    applicantName: '',
    applicantAddress: '',
    applicantRegistration: '',
    applicantRepresentative: '',
    applicantRepPosition: '',
    beneficiaryName: '',
    beneficiaryAddress: '',
    guaranteePurpose: '',
    guaranteeAmount: '',
    guaranteeAmountWords: '',
    currency: '',
    validityStartDate: '',
    validityEndDate: '',
    guaranteeType: '',
    issuanceFee: '',
    commissionRate: '',
    commissionPayment: '',
    collateralDescription: '',
    governingLaw: '',
    disputeResolution: '',
    additionalNotes: '',
    ...initialValues
  };

  const formik = useFormik({
    initialValues: defaultInitialValues,
    validationSchema: Yup.object({
      contractNumber: Yup.string(),
      contractDate: Yup.date(),
      bankName: Yup.string(),
      applicantName: Yup.string(),
      guaranteeAmount: Yup.string(),
    }),
    onSubmit: (values) => {
      console.log('Form submitted:', values);
    },
  });

  React.useEffect(() => {
    onFormChange(formik.values);
  }, [formik.values, onFormChange]);

  const renderField = (name, label, type = 'text', placeholder = '') => (
    <div className="form-group" key={name}>
      <label htmlFor={name}>{label}</label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          onChange={formik.handleChange}
          value={formik.values[name] || ''}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          onChange={formik.handleChange}
          value={formik.values[name] || ''}
        />
      )}
      {formik.errors[name] && formik.touched[name] && (
        <div className="error">{formik.errors[name]}</div>
      )}
    </div>
  );

  return (
    <div className="form-panel">
      <h2>Contract Information</h2>
      <form onSubmit={formik.handleSubmit}>
        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Basic Details
        </h3>
        {renderField('contractNumber', 'Contract Number', 'text', 'BG-2025-001')}
        {renderField('contractDate', 'Contract Date', 'date')}

        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Bank Information
        </h3>
        {renderField('bankName', 'Bank Name', 'text', 'National Bank of Commerce')}
        {renderField('bankAddress', 'Bank Address', 'text', '123 Financial District, City')}
        {renderField('bankRegistration', 'Registration Number', 'text', 'BNK-12345')}
        {renderField('bankRepresentative', 'Representative Name', 'text', 'John Doe')}
        {renderField('bankRepPosition', 'Representative Position', 'text', 'Branch Manager')}

        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Applicant Information
        </h3>
        {renderField('applicantName', 'Applicant Name', 'text', 'ABC Corporation Ltd.')}
        {renderField('applicantAddress', 'Applicant Address', 'text', '456 Business Avenue, City')}
        {renderField('applicantRegistration', 'Registration Number', 'text', 'REG-67890')}
        {renderField('applicantRepresentative', 'Representative Name', 'text', 'Jane Smith')}
        {renderField('applicantRepPosition', 'Representative Position', 'text', 'CEO')}

        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Beneficiary & Guarantee Details
        </h3>
        {renderField('beneficiaryName', 'Beneficiary Name', 'text', 'XYZ Government Agency')}
        {renderField('beneficiaryAddress', 'Beneficiary Address', 'text', '789 Government Complex')}
        {renderField('guaranteePurpose', 'Purpose of Guarantee', 'text', 'Performance of Contract No. PC-2025-100')}
        {renderField('guaranteeAmount', 'Guarantee Amount', 'text', '1,000,000.00')}
        {renderField('guaranteeAmountWords', 'Amount in Words', 'text', 'One Million Only')}
        {renderField('currency', 'Currency', 'text', 'USD')}
        {renderField('validityStartDate', 'Validity Start Date', 'date')}
        {renderField('validityEndDate', 'Validity End Date', 'date')}
        {renderField('guaranteeType', 'Type of Guarantee', 'text', 'Performance')}

        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Financial Terms
        </h3>
        {renderField('issuanceFee', 'Issuance Fee', 'text', '5,000.00')}
        {renderField('commissionRate', 'Commission Rate (%)', 'text', '2.5')}
        {renderField('commissionPayment', 'Commission Payment Terms', 'text', 'quarterly in advance')}
        {renderField('collateralDescription', 'Collateral Description', 'textarea', 'Fixed deposit receipt for USD 1,200,000')}

        <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
          Legal Terms
        </h3>
        {renderField('governingLaw', 'Governing Law', 'text', 'State of New York, USA')}
        {renderField('disputeResolution', 'Dispute Resolution', 'text', 'arbitration under ICC Rules')}
        {renderField('additionalNotes', 'Additional Notes', 'textarea', 'Any special terms or conditions')}

        {/* Render custom fields */}
        {customFields.length > 0 && (
          <>
            <h3 style={{ fontSize: '14px', marginTop: '20px', marginBottom: '15px', color: '#667eea' }}>
              Custom Fields
            </h3>
            {customFields.map((field) => {
              // Add custom field to formik values if not exists
              if (!(field.name in formik.values)) {
                formik.setFieldValue(field.name, '');
              }
              return renderField(field.name, field.label, field.type, field.placeholder);
            })}
          </>
        )}

        <div className="button-group">
          <button type="button" className="btn btn-secondary" onClick={() => formik.resetForm()}>
            Reset Form
          </button>
          <button type="button" className="btn btn-primary" onClick={() => {
            const sampleData = {
              contractNumber: 'BG-2025-12345',
              contractDate: '2025-01-15',
              bankName: 'National Bank of Commerce',
              bankAddress: '123 Financial District, New York, NY 10004',
              bankRegistration: 'BNK-NY-12345',
              bankRepresentative: 'John Michael Doe',
              bankRepPosition: 'Senior Branch Manager',
              applicantName: 'ABC Construction Corporation Ltd.',
              applicantAddress: '456 Business Avenue, Brooklyn, NY 11201',
              applicantRegistration: 'REG-NY-67890',
              applicantRepresentative: 'Jane Elizabeth Smith',
              applicantRepPosition: 'Chief Executive Officer',
              beneficiaryName: 'Department of Public Works',
              beneficiaryAddress: '789 Government Complex, Manhattan, NY 10007',
              guaranteePurpose: 'Performance of Highway Construction Contract No. PC-2025-100',
              guaranteeAmount: '1,000,000.00',
              guaranteeAmountWords: 'One Million US Dollars Only',
              currency: 'USD',
              validityStartDate: '2025-01-15',
              validityEndDate: '2025-12-31',
              guaranteeType: 'Performance',
              issuanceFee: '5,000.00',
              commissionRate: '2.5',
              commissionPayment: 'quarterly in advance',
              collateralDescription: 'Fixed deposit receipt for USD 1,200,000 (Receipt No. FD-2025-9876) with maturity date of January 31, 2026',
              governingLaw: 'State of New York, United States of America',
              disputeResolution: 'arbitration under the Rules of the International Chamber of Commerce (ICC)',
              additionalNotes: 'This guarantee is subject to the Uniform Rules for Demand Guarantees (URDG 758) published by the International Chamber of Commerce.'
            };
            formik.setValues(sampleData);
          }}>
            Fill Sample Data
          </button>
        </div>
      </form>

      <div className="field-mapper" style={{ marginTop: '20px' }}>
        <h3>Field Mapping Status</h3>
        <div className="field-list">
          {Object.keys(formik.values).filter(key => formik.values[key]).map((key) => (
            <div key={key} className="field-item">
              <span className="field-name">{key}</span>
              <span className="field-value has-value">
                {formik.values[key].toString().substring(0, 20)}
                {formik.values[key].toString().length > 20 ? '...' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FormPanel;
