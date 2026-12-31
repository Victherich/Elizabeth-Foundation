"use client";

import { useState } from "react";
import styled from "styled-components";
import Swal from "sweetalert2";

// Update this to match your Next.js API route folder path
const API_ENDPOINT = "/api/send-contact-email";

// Theme Colors
const PrimaryBlue = "#0f3d91";
const AccentRed = "#b91c1c";
const Dark = "#0f172a";
const TextMuted = "#475569";
const Border = "#cbd5e1";
const LightBg = "#f8fafc";
const White = "#ffffff";

const PURPOSE_OPTIONS = [
  "Volunteer Application",
  "EFSS Workshop Training",
  "NGO / Agency Referral",
  "Government Referral",
];

const BRANCH_OPTIONS = [
  "Ibadan Branch (Orogun, Off UI Road, Oyo State)",
  "Lagos Branch (Agungi, Lekki, Lagos State)",
];

const initialFormState = {
  purposes: [],
  preferredBranch: [],
  applicationDate: "",

  // Section 2
  fullName: "",
  dobAndGender: "",
  residentialAddress: "",
  phoneNumber: "",
  email: "",
  idNumber: "",
  emergencyContact: "",

  // Section 3
  desiredRoleOrCourse: "",
  qualifications: "",
  availability: "",
  reasonForApplying: "",

  // Section 4
  referringAgency: "",
  referringOfficer: "",
  officialPhoneEmail: "",
  referralReason: "",

  // Section 5 & 6
  agreedToDeclarations: false,
  signature: "",
  signatoryFullName: "",
  signatureDate: "",
};

export default function VolunteerReferralForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleArrayCheckbox = (field, option) => {
    setFormData((prev) => {
      const exists = prev[field].includes(option);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== option)
          : [...prev[field], option],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.purposes.length === 0) {
      return Swal.fire(
        "Required",
        "Please tick at least one Purpose of Form in Section 1.",
        "warning"
      );
    }
    if (formData.preferredBranch.length === 0) {
      return Swal.fire(
        "Required",
        "Please select a Preferred Branch Location in Section 1.",
        "warning"
      );
    }
    if (!formData.agreedToDeclarations) {
      return Swal.fire(
        "Required",
        "Please confirm that you agree to the legal declarations in Section 5.",
        "warning"
      );
    }

    const payload = {
      formTitle: "EFSS Volunteer, Workshop Training & NGO / Government Referral Form",
      purposeOfForm: formData.purposes.join(", "),
      preferredBranch: formData.preferredBranch.join(", "),
      dateOfApplicationOrReferral: formData.applicationDate || "N/A",

      fullName: formData.fullName,
      dateOfBirthAndGender: formData.dobAndGender,
      residentialAddress: formData.residentialAddress,
      phoneOrWhatsAppNumber: formData.phoneNumber,
      email: formData.email,
      nationalIdOrPassportOrStaffId: formData.idNumber,
      emergencyContactNameAndPhone: formData.emergencyContact,

      desiredRoleOrWorkshopCourse: formData.desiredRoleOrCourse || "N/A",
      relevantQualificationsOrExperience: formData.qualifications || "N/A",
      availabilityDaysAndHours: formData.availability || "N/A",
      reasonForApplyingOrGoals: formData.reasonForApplying || "N/A",

      referringAgencyNgoMinistry: formData.referringAgency || "N/A",
      referringOfficerNameAndTitle: formData.referringOfficer || "N/A",
      officialPhoneAndEmail: formData.officialPhoneEmail || "N/A",
      reasonForReferralOrRequiredSupport: formData.referralReason || "N/A",

      agreedToLegalDeclarations: formData.agreedToDeclarations ? "Yes" : "No",
      applicantSignature: formData.signature,
      signatoryFullName: formData.signatoryFullName || formData.fullName,
      signatureDate: formData.signatureDate || formData.applicationDate,
    };

    try {
      setSubmitting(true);
      Swal.fire({
        text: "Submitting your form...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || data.error || "Submission failed.");
      }

      Swal.fire({
        icon: "success",
        title: "Form Submitted!",
        text: "Your application / referral has been sent to EFSS Clinical Hub & Workshop.",
      });
      setFormData(initialFormState);
    } catch (error) {
      Swal.fire("Error", error.message || "Could not submit form.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      <FormCard onSubmit={handleSubmit}>
        {/* Header */}
        <OrgHeader>
          <OrgTitle>EFSS CLINICAL HUB &amp; WORKSHOP</OrgTitle>
          <OrgSubRed>Elizabeth Foundation SS — A Registered NGO</OrgSubRed>
          <OrgMeta>Registration No. 9891785 | Established 2017</OrgMeta>
          <OrgMeta>
            <strong>Ibadan Branch:</strong> Orogun, Off UI Road, Ibadan, Oyo State
          </OrgMeta>
          <OrgMeta>
            <strong>Lagos Branch:</strong> 4 Barrister Lloyds Crescent, Agungi, Lekki, Lagos State
          </OrgMeta>
        </OrgHeader>

        <TitleBox>
          <FormTitle>
            VOLUNTEER, WORKSHOP TRAINING &amp; NGO / GOVERNMENT REFERRAL FORM
          </FormTitle>
          <FormSubtitle>
            Governed by the Laws of the Federal Republic of Nigeria (CAMA 2020, Child Rights Act &amp; NDPA 2023)
          </FormSubtitle>
        </TitleBox>

        {/* SECTION 1 */}
        <SectionBlock>
          <SectionBar>SECTION 1: APPLICATION / REFERRAL CATEGORY &amp; PREFERRED BRANCH</SectionBar>
          <Table>
            <tbody>
              <Row>
                <LabelCell>Purpose of Form (Tick all that apply) *</LabelCell>
                <InputCell>
                  <CheckboxGrid>
                    {PURPOSE_OPTIONS.map((opt) => (
                      <CheckboxLabel key={opt}>
                        <input
                          type="checkbox"
                          checked={formData.purposes.includes(opt)}
                          onChange={() => handleArrayCheckbox("purposes", opt)}
                        />
                        <span>{opt}</span>
                      </CheckboxLabel>
                    ))}
                  </CheckboxGrid>
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Preferred Branch Location *</LabelCell>
                <InputCell>
                  <CheckboxGrid>
                    {BRANCH_OPTIONS.map((opt) => (
                      <CheckboxLabel key={opt}>
                        <input
                          type="checkbox"
                          checked={formData.preferredBranch.includes(opt)}
                          onChange={() => handleArrayCheckbox("preferredBranch", opt)}
                        />
                        <span>{opt}</span>
                      </CheckboxLabel>
                    ))}
                  </CheckboxGrid>
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Date of Application / Referral *</LabelCell>
                <InputCell>
                  <Input
                    type="date"
                    name="applicationDate"
                    value={formData.applicationDate}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
            </tbody>
          </Table>
        </SectionBlock>

        {/* SECTION 2 */}
        <SectionBlock>
          <SectionHeading>SECTION 2: APPLICANT / TRAINEE / REFERRED PERSON DETAILS</SectionHeading>
          <SectionBar>PERSONAL &amp; IDENTIFICATION INFORMATION</SectionBar>
          <Table>
            <tbody>
              <Row>
                <LabelCell>Full Name (Surname First) *</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="fullName"
                    placeholder="e.g. Okonkwo, Adaobi Grace"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Date of Birth &amp; Gender *</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="dobAndGender"
                    placeholder="e.g. 14/05/1996 — Female"
                    value={formData.dobAndGender}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Residential Address *</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="residentialAddress"
                    placeholder="Full residential address"
                    value={formData.residentialAddress}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Phone / WhatsApp Number *</LabelCell>
                <InputCell>
                  <Input
                    type="tel"
                    name="phoneNumber"
                    placeholder="e.g. +234 800 000 0000"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Email Address *</LabelCell>
                <InputCell>
                  <Input
                    type="email"
                    name="email"
                    placeholder="e.g. name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>National ID (NIN) / Passport / Staff ID *</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="idNumber"
                    placeholder="Enter ID number"
                    value={formData.idNumber}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Emergency Contact Name &amp; Phone *</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="emergencyContact"
                    placeholder="Name & phone number"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    required
                  />
                </InputCell>
              </Row>
            </tbody>
          </Table>
        </SectionBlock>

        {/* SECTION 3 */}
        <SectionBlock>
          <SectionHeading>SECTION 3: VOLUNTEER ROLE OR EFSS WORKSHOP TRAINING DETAILS</SectionHeading>
          <SectionBarRow>
            <span>FIELD</span>
            <span>DETAILS</span>
          </SectionBarRow>
          <Table>
            <tbody>
              <Row>
                <LabelCell>Desired Role / Workshop Course</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="desiredRoleOrCourse"
                    placeholder="Enter desired role or course"
                    value={formData.desiredRoleOrCourse}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Relevant Qualifications / Experience</LabelCell>
                <InputCell>
                  <Textarea
                    name="qualifications"
                    placeholder="Briefly list relevant qualifications or experience"
                    value={formData.qualifications}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Availability (Days &amp; Hours)</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="availability"
                    placeholder="e.g. Mon – Fri, 9:00 AM – 3:00 PM"
                    value={formData.availability}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Reason for Applying / Goals</LabelCell>
                <InputCell>
                  <Textarea
                    name="reasonForApplying"
                    placeholder="State your reason for applying and goals"
                    value={formData.reasonForApplying}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
            </tbody>
          </Table>
        </SectionBlock>

        {/* SECTION 4 */}
        <SectionBlock>
          <SectionHeading>
            SECTION 4: NGO / GOVERNMENT AGENCY REFERRAL (COMPLETE IF APPLICABLE)
          </SectionHeading>
          <SectionBar>REFERRING ORGANIZATION / MINISTRY / AGENCY DETAILS</SectionBar>
          <Table>
            <tbody>
              <Row>
                <LabelCell>Referring Agency / NGO / Ministry</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="referringAgency"
                    placeholder="Organization or ministry name"
                    value={formData.referringAgency}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Referring Officer Name &amp; Title</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="referringOfficer"
                    placeholder="Officer full name & title"
                    value={formData.referringOfficer}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Official Phone &amp; Email</LabelCell>
                <InputCell>
                  <Input
                    type="text"
                    name="officialPhoneEmail"
                    placeholder="Official phone & email"
                    value={formData.officialPhoneEmail}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
              <Row>
                <LabelCell>Reason for Referral / Required Support</LabelCell>
                <InputCell>
                  <Textarea
                    name="referralReason"
                    placeholder="Describe reason for referral and support needed"
                    value={formData.referralReason}
                    onChange={handleChange}
                  />
                </InputCell>
              </Row>
            </tbody>
          </Table>
        </SectionBlock>

        {/* SECTION 5 */}
        <SectionBlock>
          <SectionHeading>SECTION 5: LEGAL DECLARATIONS &amp; SAFEGUARDING AGREEMENT (NIGERIA)</SectionHeading>
          <LegalText>
            In compliance with the <strong>Companies and Allied Matters Act (CAMA) 2020 (Part F — Incorporated Trustees)</strong>, the <strong>Nigeria Data Protection Act (NDPA) 2023</strong>, and the <strong>Child Rights Act</strong> of the Federal Republic of Nigeria, the Applicant / Volunteer / Referring Party agrees to the following legal terms:
          </LegalText>
          <LegalList>
            <li>
              <strong>Accuracy of Information:</strong> I declare that all information provided in this form is true, complete, and accurate to the best of my knowledge.
            </li>
            <li>
              <strong>Voluntary Status (If Volunteering):</strong> I understand that a volunteer placement with EFSS Clinical Hub &amp; Workshop is strictly charitable and does not create an employer-employee contract or entitlement to salary, wages, or statutory employment benefits under the Nigerian Labour Act, unless expressly stated in a separate written contract.
            </li>
            <li>
              <strong>Data Protection &amp; Confidentiality:</strong> All personal, medical, or sensitive information regarding patients, children, staff, and beneficiaries accessed during any training, workshop, or volunteer service shall remain strictly confidential in compliance with the <strong>NDPA 2023</strong>. Unauthorized photography, recording, or social media posting is strictly prohibited.
            </li>
            <li>
              <strong>Child Safeguarding &amp; Code of Conduct:</strong> I commit to upholding the highest standards of ethics, safety, and respect for all children, parents, patients, and community members at all times, and agree to abide by the Organization&apos;s safeguarding policies and Nigerian law.
            </li>
            <li>
              <strong>Health &amp; Safety:</strong> I agree to follow all clinical, workshop, and safety protocols issued by EFSS staff at both the Ibadan and Lagos branches.
            </li>
          </LegalList>

          <AgreeBox>
            <input
              type="checkbox"
              id="agreedToDeclarations"
              name="agreedToDeclarations"
              checked={formData.agreedToDeclarations}
              onChange={handleChange}
              required
            />
            <label htmlFor="agreedToDeclarations">
              I confirm that I have read, understood, and voluntarily agreed to the legal declarations and safeguarding terms stated above. *
            </label>
          </AgreeBox>
        </SectionBlock>

        {/* SECTION 6 */}
        <SectionBlock>
          <SectionHeading>SECTION 6: EXECUTION, CONSENT &amp; OFFICIAL APPROVAL</SectionHeading>
          <LegalText>
            By signing below, I confirm that I have read, understood, and voluntarily agreed to the terms and legal declarations stated in this form.
          </LegalText>

          <SignatureGrid>
            <SigBox>
              <SigHeader>FOR: APPLICANT / VOLUNTEER / REFERRING OFFICER</SigHeader>
              <SigBody>
                <FieldGroup>
                  <SmallLabel>Signature (Type Full Name) *</SmallLabel>
                  <Input
                    type="text"
                    name="signature"
                    placeholder="Type your signature"
                    value={formData.signature}
                    onChange={handleChange}
                    required
                    style={{ fontStyle: "italic" }}
                  />
                </FieldGroup>
                <FieldGroup>
                  <SmallLabel>Full Name *</SmallLabel>
                  <Input
                    type="text"
                    name="signatoryFullName"
                    placeholder="Full name"
                    value={formData.signatoryFullName}
                    onChange={handleChange}
                    required
                  />
                </FieldGroup>
                <FieldGroup>
                  <SmallLabel>Date *</SmallLabel>
                  <Input
                    type="date"
                    name="signatureDate"
                    value={formData.signatureDate}
                    onChange={handleChange}
                    required
                  />
                </FieldGroup>
              </SigBody>
            </SigBox>

            <SigBox>
              <SigHeader>FOR: EFSS CLINICAL HUB &amp; WORKSHOP (OFFICIAL USE)</SigHeader>
              <SigBody style={{ opacity: 0.7 }}>
                <FieldGroup>
                  <SmallLabel>Authorized Signatory / Stamp</SmallLabel>
                  <OfficialPlaceholder>For official use only</OfficialPlaceholder>
                </FieldGroup>
                <FieldGroup>
                  <SmallLabel>Name &amp; Title</SmallLabel>
                  <OfficialPlaceholder>—</OfficialPlaceholder>
                </FieldGroup>
                <FieldGroup>
                  <SmallLabel>Status</SmallLabel>
                  <StatusRow>
                    <span>☐ Approved</span>
                    <span>☐ Pending</span>
                    <span>☐ Declined</span>
                  </StatusRow>
                </FieldGroup>
                <FieldGroup>
                  <SmallLabel>Date</SmallLabel>
                  <OfficialPlaceholder>—</OfficialPlaceholder>
                </FieldGroup>
              </SigBody>
            </SigBox>
          </SignatureGrid>
        </SectionBlock>

        <SubmitRow>
          <SubmitButton type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application / Referral Form"}
          </SubmitButton>
        </SubmitRow>

        {/* Official Contact Footer */}
        <Footer>
          <p>
            <strong>Official Contact &amp; Digital Channels:</strong>
            <br />
            Website: www.elizabeth-foundationss.com | Email: elizabethfoundationss21@gmail.com | WhatsApp: +234 812 902 1662
            <br />
            Instagram: @elizabethfoundationss | TikTok: @efss_clinical_workshop | Facebook: Elizabeth Foundation SS | YouTube: https://www.youtube.com/@EFSS-clinicalhubworkshop
          </p>
          <Tagline>
            Together, we can do more for our community.
            <br />• Stronger Healthcare. Healthier Community. Brighter Future.
          </Tagline>
        </Footer>
      </FormCard>
    </PageWrapper>
  );
}

// --- Styled Components (10px max spacing rule) ---

const PageWrapper = styled.section`
  width: 100%;
  min-height: 100vh;
  background: ${LightBg};
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
`;

const FormCard = styled.form`
  width: 100%;
  max-width: 900px;
  background: ${White};
  border: 1px solid ${Border};
  border-radius: 10px;
  padding: 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: ${Dark};
`;

const OrgHeader = styled.div`
  text-align: center;
  border-bottom: 3px solid ${PrimaryBlue};
  padding-bottom: 10px;
`;

const OrgTitle = styled.h1`
  margin: 0;
  font-size: 1.4rem;
  font-weight: 900;
  color: ${PrimaryBlue};
`;

const OrgSubRed = styled.p`
  margin: 4px 0 0;
  font-size: 0.9rem;
  font-weight: 700;
  color: ${AccentRed};
`;

const OrgMeta = styled.p`
  margin: 2px 0 0;
  font-size: 0.8rem;
  color: ${TextMuted};
`;

const TitleBox = styled.div`
  border: 1px solid ${PrimaryBlue};
  border-radius: 6px;
  padding: 10px;
  text-align: center;
  background: #f8fafc;
`;

const FormTitle = styled.h2`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  color: ${PrimaryBlue};
`;

const FormSubtitle = styled.p`
  margin: 4px 0 0;
  font-size: 0.8rem;
  color: ${TextMuted};
  font-weight: 600;
`;

const SectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const SectionHeading = styled.h3`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 800;
  color: ${PrimaryBlue};
  border-bottom: 1px solid ${Border};
  padding-bottom: 4px;
`;

const SectionBar = styled.div`
  background: ${PrimaryBlue};
  color: ${White};
  font-size: 0.8rem;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 4px 4px 0 0;
`;

const SectionBarRow = styled(SectionBar)`
  display: grid;
  grid-template-columns: 35% 65%;
  @media (max-width: 640px) {
    display: none;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid ${Border};
`;

const Row = styled.tr`
  border-bottom: 1px solid ${Border};
  @media (max-width: 640px) {
    display: flex;
    flex-direction: column;
  }
`;

const LabelCell = styled.td`
  width: 35%;
  background: ${LightBg};
  padding: 8px 10px;
  font-size: 0.82rem;
  font-weight: 700;
  color: ${Dark};
  border-right: 1px solid ${Border};
  vertical-align: top;

  @media (max-width: 640px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid ${Border};
    box-sizing: border-box;
  }
`;

const InputCell = styled.td`
  width: 65%;
  padding: 8px 10px;
  vertical-align: top;

  @media (max-width: 640px) {
    width: 100%;
    box-sizing: border-box;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 7px 10px;
  font-size: 0.85rem;
  border: 1px solid ${Border};
  border-radius: 6px;
  box-sizing: border-box;
  outline: none;
  color: ${Dark};
  background: ${White};

  &:focus {
    border-color: ${PrimaryBlue};
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 60px;
  padding: 7px 10px;
  font-size: 0.85rem;
  border: 1px solid ${Border};
  border-radius: 6px;
  box-sizing: border-box;
  outline: none;
  resize: vertical;
  color: ${Dark};
  background: ${White};

  &:focus {
    border-color: ${PrimaryBlue};
  }
`;

const CheckboxGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const CheckboxLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: ${Dark};
  cursor: pointer;
`;

const LegalText = styled.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${TextMuted};
  line-height: 1.5;
`;

const LegalList = styled.ol`
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  color: ${Dark};
  line-height: 1.5;
`;

const AgreeBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 10px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: ${Dark};
`;

const SignatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const SigBox = styled.div`
  border: 1px solid ${Border};
  border-radius: 6px;
  overflow: hidden;
`;

const SigHeader = styled.div`
  background: ${PrimaryBlue};
  color: ${White};
  font-size: 0.78rem;
  font-weight: 700;
  padding: 6px 10px;
`;

const SigBody = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SmallLabel = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: ${Dark};
`;

const OfficialPlaceholder = styled.div`
  padding: 7px 10px;
  font-size: 0.8rem;
  color: ${TextMuted};
  border: 1px dashed ${Border};
  border-radius: 6px;
  background: ${LightBg};
`;

const StatusRow = styled.div`
  display: flex;
  gap: 10px;
  font-size: 0.8rem;
  color: ${TextMuted};
`;

const SubmitRow = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 6px;
`;

const SubmitButton = styled.button`
  background: ${PrimaryBlue};
  color: ${White};
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.92;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Footer = styled.div`
  border-top: 2px solid ${PrimaryBlue};
  padding-top: 8px;
  text-align: center;
  font-size: 0.75rem;
  color: ${TextMuted};
  line-height: 1.5;

  p {
    margin: 0;
  }
`;

const Tagline = styled.p`
  margin: 6px 0 0 !important;
  font-weight: 700;
  color: ${AccentRed};
`;