import React from 'react';

const DynamicField = ({ value, placeholder, fieldName }) => {
  const isEmpty = !value || value.trim() === '';
  const className = isEmpty ? 'dynamic-field empty' : 'dynamic-field filled';

  return (
    <span className={className} data-field={fieldName}>
      {isEmpty ? `[${placeholder}]` : value}
    </span>
  );
};

const DocumentTemplate = ({ formData }) => {
  return (
    <div className="document-preview">
      <h1>Bank Guarantee Issuance Contract</h1>

      <p style={{ textAlign: 'right', marginBottom: '30px' }}>
        <strong>Contract No:</strong> <DynamicField value={formData.contractNumber} placeholder="Contract Number" fieldName="contractNumber" />
        <br />
        <strong>Date:</strong> <DynamicField value={formData.contractDate} placeholder="Date" fieldName="contractDate" />
      </p>

      <h2>Parties to the Agreement</h2>

      <p>
        This Bank Guarantee Issuance Contract (hereinafter referred to as the "<strong>Agreement</strong>")
        is entered into on <DynamicField value={formData.contractDate} placeholder="Date" fieldName="contractDate" />
        by and between:
      </p>

      <p>
        <strong>1. THE BANK:</strong>
        <br />
        Name: <DynamicField value={formData.bankName} placeholder="Bank Name" fieldName="bankName" />
        <br />
        Address: <DynamicField value={formData.bankAddress} placeholder="Bank Address" fieldName="bankAddress" />
        <br />
        Registration Number: <DynamicField value={formData.bankRegistration} placeholder="Registration No." fieldName="bankRegistration" />
        <br />
        Represented by: <DynamicField value={formData.bankRepresentative} placeholder="Representative Name" fieldName="bankRepresentative" />
        <br />
        Position: <DynamicField value={formData.bankRepPosition} placeholder="Position" fieldName="bankRepPosition" />
        <br />
        (hereinafter referred to as the "<em>Bank</em>" or "<em>Guarantor</em>")
      </p>

      <p style={{ textAlign: 'center', margin: '20px 0' }}>
        <strong>AND</strong>
      </p>

      <p>
        <strong>2. THE APPLICANT:</strong>
        <br />
        Name: <DynamicField value={formData.applicantName} placeholder="Applicant Name" fieldName="applicantName" />
        <br />
        Address: <DynamicField value={formData.applicantAddress} placeholder="Applicant Address" fieldName="applicantAddress" />
        <br />
        Registration Number: <DynamicField value={formData.applicantRegistration} placeholder="Registration No." fieldName="applicantRegistration" />
        <br />
        Represented by: <DynamicField value={formData.applicantRepresentative} placeholder="Representative Name" fieldName="applicantRepresentative" />
        <br />
        Position: <DynamicField value={formData.applicantRepPosition} placeholder="Position" fieldName="applicantRepPosition" />
        <br />
        (hereinafter referred to as the "<em>Applicant</em>" or "<em>Client</em>")
      </p>

      <h2>Recitals</h2>

      <p>
        <strong>WHEREAS</strong>, the Applicant has requested the Bank to issue a Bank Guarantee
        in favor of <DynamicField value={formData.beneficiaryName} placeholder="Beneficiary Name" fieldName="beneficiaryName" />
        (hereinafter referred to as the "<em>Beneficiary</em>") for the purpose
        of <DynamicField value={formData.guaranteePurpose} placeholder="Purpose of Guarantee" fieldName="guaranteePurpose" />;
      </p>

      <p>
        <strong>AND WHEREAS</strong>, the Bank has agreed to issue such Bank Guarantee subject to
        the terms and conditions set forth in this Agreement;
      </p>

      <p>
        <strong>NOW, THEREFORE</strong>, in consideration of the mutual covenants and agreements
        hereinafter set forth, the parties agree as follows:
      </p>

      <h2>Article 1: Guarantee Details</h2>

      <p>
        <strong>1.1 Guarantee Amount:</strong> The Bank shall issue a Bank Guarantee for an amount
        of <DynamicField value={formData.guaranteeAmount} placeholder="Amount" fieldName="guaranteeAmount" />
        (<DynamicField value={formData.guaranteeAmountWords} placeholder="Amount in Words" fieldName="guaranteeAmountWords" />)
        in currency <DynamicField value={formData.currency} placeholder="Currency" fieldName="currency" />.
      </p>

      <p>
        <strong>1.2 Beneficiary:</strong> The Bank Guarantee shall be issued in favor of:
        <br />
        Name: <DynamicField value={formData.beneficiaryName} placeholder="Beneficiary Name" fieldName="beneficiaryName" />
        <br />
        Address: <DynamicField value={formData.beneficiaryAddress} placeholder="Beneficiary Address" fieldName="beneficiaryAddress" />
      </p>

      <p>
        <strong>1.3 Validity Period:</strong> The Bank Guarantee shall be valid from{' '}
        <DynamicField value={formData.validityStartDate} placeholder="Start Date" fieldName="validityStartDate" /> to{' '}
        <DynamicField value={formData.validityEndDate} placeholder="End Date" fieldName="validityEndDate" />.
      </p>

      <p>
        <strong>1.4 Type of Guarantee:</strong> This is a{' '}
        <DynamicField value={formData.guaranteeType} placeholder="Type of Guarantee" fieldName="guaranteeType" /> Guarantee.
      </p>

      <h2>Article 2: Terms and Conditions</h2>

      <p>
        <strong>2.1 Issuance Fee:</strong> The Applicant shall pay to the Bank an issuance fee
        of <DynamicField value={formData.issuanceFee} placeholder="Fee Amount" fieldName="issuanceFee" />
        plus applicable taxes upon execution of this Agreement.
      </p>

      <p>
        <strong>2.2 Commission:</strong> The Applicant agrees to pay a commission
        of <DynamicField value={formData.commissionRate} placeholder="Rate" fieldName="commissionRate" />%
        per annum on the guaranteed amount, payable{' '}
        <DynamicField value={formData.commissionPayment} placeholder="Payment Terms" fieldName="commissionPayment" />.
      </p>

      <p>
        <strong>2.3 Collateral:</strong> As security for the obligations under this Agreement,
        the Applicant shall provide the following collateral:
        <br />
        <DynamicField value={formData.collateralDescription} placeholder="Collateral Description" fieldName="collateralDescription" />
      </p>

      <p>
        <strong>2.4 Indemnity:</strong> The Applicant hereby agrees to indemnify and hold harmless
        the Bank from and against all claims, demands, liabilities, costs, and expenses arising
        from or in connection with the issuance of the Bank Guarantee.
      </p>

      <h2>Article 3: Obligations of the Applicant</h2>

      <p>The Applicant undertakes to:</p>
      <ul>
        <li>Provide all necessary documentation and information required by the Bank for the issuance of the Guarantee;</li>
        <li>Pay all fees, commissions, and charges as stipulated in this Agreement;</li>
        <li>Immediately reimburse the Bank for any amounts paid under the Bank Guarantee;</li>
        <li>Maintain the collateral in good condition and ensure its value does not diminish;</li>
        <li>Notify the Bank immediately of any material changes in financial condition or business operations;</li>
        <li>Comply with all applicable laws and regulations related to the underlying transaction.</li>
      </ul>

      <h2>Article 4: Rights of the Bank</h2>

      <p>The Bank reserves the right to:</p>
      <ul>
        <li>Refuse to issue or renew the Bank Guarantee if the Applicant fails to meet the agreed conditions;</li>
        <li>Demand additional collateral if the Bank deems the existing collateral insufficient;</li>
        <li>Set off any amounts due from the Applicant against any deposits or funds held by the Bank;</li>
        <li>Realize the collateral in the event of default by the Applicant;</li>
        <li>Modify the terms of this Agreement with the written consent of the Applicant.</li>
      </ul>

      <h2>Article 5: Governing Law and Dispute Resolution</h2>

      <p>
        <strong>5.1 Governing Law:</strong> This Agreement shall be governed by and construed in
        accordance with the laws of <DynamicField value={formData.governingLaw} placeholder="Jurisdiction" fieldName="governingLaw" />.
      </p>

      <p>
        <strong>5.2 Dispute Resolution:</strong> Any disputes arising from or in connection with
        this Agreement shall be resolved through{' '}
        <DynamicField value={formData.disputeResolution} placeholder="Resolution Method" fieldName="disputeResolution" />.
      </p>

      <h2>Article 6: Miscellaneous Provisions</h2>

      <p>
        <strong>6.1 Amendments:</strong> No amendment or modification of this Agreement shall be
        valid unless made in writing and signed by both parties.
      </p>

      <p>
        <strong>6.2 Notices:</strong> All notices under this Agreement shall be in writing and
        delivered to the addresses specified above or such other address as may be designated by either party.
      </p>

      <p>
        <strong>6.3 Severability:</strong> If any provision of this Agreement is found to be
        invalid or unenforceable, the remaining provisions shall continue in full force and effect.
      </p>

      <p>
        <strong>6.4 Entire Agreement:</strong> This Agreement constitutes the entire agreement
        between the parties and supersedes all prior negotiations, representations, and agreements.
      </p>

      <p style={{ marginTop: '40px' }}>
        <strong>IN WITNESS WHEREOF</strong>, the parties hereto have executed this Agreement on
        the date first above written.
      </p>

      <div className="signature-section">
        <div className="signature-block">
          <div className="signature-line"></div>
          <p><strong>FOR THE BANK</strong></p>
          <p>Name: <DynamicField value={formData.bankRepresentative} placeholder="Name" fieldName="bankRepresentative" /></p>
          <p>Position: <DynamicField value={formData.bankRepPosition} placeholder="Position" fieldName="bankRepPosition" /></p>
          <p>Date: <DynamicField value={formData.contractDate} placeholder="Date" fieldName="contractDate" /></p>
        </div>

        <div className="signature-block">
          <div className="signature-line"></div>
          <p><strong>FOR THE APPLICANT</strong></p>
          <p>Name: <DynamicField value={formData.applicantRepresentative} placeholder="Name" fieldName="applicantRepresentative" /></p>
          <p>Position: <DynamicField value={formData.applicantRepPosition} placeholder="Position" fieldName="applicantRepPosition" /></p>
          <p>Date: <DynamicField value={formData.contractDate} placeholder="Date" fieldName="contractDate" /></p>
        </div>
      </div>

      {formData.additionalNotes && (
        <>
          <h2 style={{ marginTop: '40px' }}>Additional Notes</h2>
          <p>{formData.additionalNotes}</p>
        </>
      )}
    </div>
  );
};

export default DocumentTemplate;
