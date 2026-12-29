"use client";

import { useEffect, useState } from "react";
import { db } from "@/firebaseConfig";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
  query,
} from "firebase/firestore";
import styled from "styled-components";
import Swal from "sweetalert2";

// 🎨 ENITZ GLOBAL BRAND THEME COLORS
const PrimaryNavy ="rgba(115, 23, 28, 0.95) ";
const PrimaryCyan = "rgba(85, 15, 18, 0.95)";
const ThemeGradient = "linear-gradient(135deg, rgba(115, 23, 28, 0.95) 0%, rgba(85, 15, 18, 0.95) 100%)";


// 🎨 UPDATED THEME COLORS
// const PrimaryNavy = "#0B1B48";
// const PrimaryCyan = "#00AEEF";
const Dark = "#0f172a";
const Border = "#cbd5e1";
const White = "#ffffff";
const TextMuted = "#475569";
const LightBg = "#f8fafc";
// const ThemeGradient = "linear-gradient(135deg, #0B1B48 0%, #00AEEF 100%)";
const Danger = "#ef4444";

const UPLOAD_ENDPOINT = "https://elexdontech.com/api/efss/upload_pdf.php";
const FIRESTORE_COLLECTION = "efss_forms";

// 🌟 Styled Components (Strict max 10px spacing/gaps/margins/padding rule)
const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: ${Dark};
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  font-family: inherit;
`;

const HeaderBanner = styled.div`
  background: ${ThemeGradient};
  color: ${White};
  padding: 10px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 15px 35px rgba(11, 27, 72, 0.2);
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    top: -30px;
    right: -30px;
    width: 120px;
    height: 120px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    pointer-events: none;
  }
`;

const ColorfulTitle = styled.h1`
  font-size: 1.6rem;
  font-weight: 900;
  margin: 0;
  color: ${White};
  letter-spacing: -0.02em;
`;

const ColorfulSub = styled.p`
  font-size: 0.95rem;
  margin: 0;
  color: rgba(255, 255, 255, 0.95);
  font-weight: 500;
`;

const ActionRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px 0 0 0;
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const ColorfulSectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 900;
  margin: 0;
  background: ${ThemeGradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const PrimaryButton = styled.button`
  background: ${ThemeGradient};
  color: ${White};
  border: none;
  border-radius: 8px;
  padding: 8px 10px;
  font-weight: 800;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 4px 15px rgba(0, 174, 239, 0.3);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 174, 239, 0.4);
  }
`;

const FormsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 10px;
`;

const FormCard = styled.div`
  background: ${White};
  border-radius: 10px;
  padding: 10px;
  border: 1px solid ${Border};
  border-left: 4px solid ${PrimaryCyan};
  box-shadow: 0 4px 15px rgba(15, 23, 42, 0.03);
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all 0.25s ease;

  &:hover {
    border-color: rgba(0, 174, 239, 0.3);
    box-shadow: 0 8px 25px rgba(15, 23, 42, 0.06);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FormTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 800;
  color: ${Dark};
  word-break: break-word;
`;

const MetaText = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: ${TextMuted};
  word-break: break-all;
  font-weight: 600;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 5px;
  flex-wrap: wrap;
`;

const ViewLink = styled.a`
  background: rgba(11, 27, 72, 0.08);
  color: ${PrimaryNavy};
  border: 1px solid rgba(11, 27, 72, 0.2);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.8rem;
  font-weight: 800;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(11, 27, 72, 0.16);
  }
`;

const EditButton = styled.button`
  background: rgba(0, 174, 239, 0.1);
  color: ${PrimaryCyan};
  border: 1px solid rgba(0, 174, 239, 0.2);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 174, 239, 0.2);
  }
`;

const DeleteButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  color: ${Danger};
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
  }
`;

const LoadingContainer = styled.div`
  padding: 10px;
  text-align: center;
  color: ${Dark};
  font-weight: 700;
  background: ${White};
  border-radius: 10px;
  border: 1px solid ${Border};
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 10px;
  box-sizing: border-box;
`;

const ModalContainer = styled.div`
  background: ${White};
  border-radius: 10px;
  padding: 10px;
  width: 100%;
  max-width: 420px;
  border: 1px solid ${Border};
  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.15);
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ModalTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 900;
  background: ${ThemeGradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const StyledInput = styled.input`
  border: 1px solid ${Border};
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 0.9rem;
  outline: none;
  color: ${Dark};
  width: 100%;
  box-sizing: border-box;
  margin: 0;
  font-weight: 600;

  &:focus {
    border-color: ${PrimaryCyan};
    box-shadow: 0 0 0 3px rgba(0, 174, 239, 0.15);
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 5px;
`;

const CancelButton = styled.button`
  background: ${LightBg};
  color: ${TextMuted};
  border: 1px solid ${Border};
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.85rem;
  font-weight: 800;
  cursor: pointer;

  &:hover {
    background: #cbd5e1;
    color: ${Dark};
  }
`;

const SaveButton = styled.button`
  background: ${ThemeGradient};
  color: ${White};
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 0.85rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0, 174, 239, 0.2);

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function EfssFormsUploadPage() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Modal State Controls
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingForm, setEditingForm] = useState(null);
  const [titleInput, setTitleInput] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchForms = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, FIRESTORE_COLLECTION), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const list = querySnapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setForms(list);
    } catch (error) {
      Swal.fire("Error", "Failed to load EFSS forms.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const openAddModal = () => {
    setEditingForm(null);
    setTitleInput("");
    setPdfFile(null);
    setIsModalOpen(true);
  };

  const openEditModal = (formItem) => {
    setEditingForm(formItem);
    setTitleInput(formItem.title || "");
    setPdfFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setIsModalOpen(false);
    setEditingForm(null);
    setTitleInput("");
    setPdfFile(null);
  };

  const uploadPdfToCpanel = async (file) => {
    const formData = new FormData();
    formData.append("pdf", file);

    const headers = {};
    if (process.env.NEXT_PUBLIC_EFSS_UPLOAD_KEY) {
      headers["X-API-Key"] = process.env.NEXT_PUBLIC_EFSS_UPLOAD_KEY;
    }

    const res = await fetch(UPLOAD_ENDPOINT, {
      method: "POST",
      headers,
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data?.success || !data?.pdfUrl) {
      throw new Error(data?.error || "PDF upload failed.");
    }
    return data.pdfUrl;
  };

  const handleSaveForm = async (e) => {
    e.preventDefault();
    const cleanTitle = titleInput.trim();
    if (!cleanTitle) {
      Swal.fire("Validation", "Please enter a form title.", "warning");
      return;
    }

    if (!editingForm && !pdfFile) {
      Swal.fire("Validation", "Please select a PDF file.", "warning");
      return;
    }

    if (pdfFile && pdfFile.type !== "application/pdf" && !pdfFile.name.toLowerCase().endsWith(".pdf")) {
      Swal.fire("Validation", "Only .pdf files are allowed.", "warning");
      return;
    }

    try {
      setSaving(true);
      let pdfUrl = editingForm?.pdfUrl || "";

      if (pdfFile) {
        pdfUrl = await uploadPdfToCpanel(pdfFile);
      }

      if (editingForm) {
        await updateDoc(doc(db, FIRESTORE_COLLECTION, editingForm.id), {
          title: cleanTitle,
          pdfUrl,
          updatedAt: serverTimestamp(),
        });
        Swal.fire("Updated!", "EFSS form updated successfully.", "success");
      } else {
        await addDoc(collection(db, FIRESTORE_COLLECTION), {
          title: cleanTitle,
          pdfUrl,
          createdAt: serverTimestamp(),
        });
        Swal.fire("Uploaded!", "PDF uploaded and saved to Firestore.", "success");
      }

      closeModal();
      fetchForms();
    } catch (error) {
      Swal.fire("Error", error?.message || "Could not save form.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteForm = async (formItem) => {
    const result = await Swal.fire({
      title: "Delete form record?",
      text: `Remove "${formItem.title}" from Firestore?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: Danger,
      cancelButtonColor: TextMuted,
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteDoc(doc(db, FIRESTORE_COLLECTION, formItem.id));
      Swal.fire("Deleted!", "Form record removed.", "success");
      fetchForms();
    } catch (error) {
      Swal.fire("Error", "Could not delete form.", "error");
    }
  };

  const filteredForms = forms.filter((item) =>
    (item.title || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <LoadingContainer>Loading EFSS forms...</LoadingContainer>;
  }

  return (
    <Container>
      <HeaderBanner>
        <ColorfulTitle>EFSS Forms Management 📄</ColorfulTitle>
        <ColorfulSub>
          Upload PDF forms to cPanel and store their title and returned PDF URL in Firestore.
        </ColorfulSub>
      </HeaderBanner>

      <ActionRow>
        <ColorfulSectionTitle>All EFSS Forms ({forms.length})</ColorfulSectionTitle>

        <StyledInput
          type="text"
          placeholder="Search forms by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ maxWidth: "250px", marginRight: "10px" }}
        />

        <PrimaryButton onClick={openAddModal}>
          <span>+ Upload Form PDF</span>
        </PrimaryButton>
      </ActionRow>

      {filteredForms.length === 0 ? (
        <LoadingContainer>
          No forms found. Click &quot;+ Upload Form PDF&quot; to add one.
        </LoadingContainer>
      ) : (
        <FormsGrid>
          {filteredForms.map((item) => (
            <FormCard key={item.id}>
              <CardHeader>
                <FormTitle>{item.title}</FormTitle>
              </CardHeader>
              <MetaText>{item.pdfUrl}</MetaText>
              <ButtonGroup>
                {item.pdfUrl && (
                  <ViewLink href={item.pdfUrl} target="_blank" rel="noopener noreferrer">
                    View PDF
                  </ViewLink>
                )}
                <EditButton onClick={() => openEditModal(item)}>Edit</EditButton>
                <DeleteButton onClick={() => handleDeleteForm(item)}>Delete</DeleteButton>
              </ButtonGroup>
            </FormCard>
          ))}
        </FormsGrid>
      )}

      {/* 🌟 Custom Upload / Edit Modal */}
      {isModalOpen && (
        <ModalOverlay onClick={closeModal}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalTitle>{editingForm ? "Edit EFSS Form" : "Upload EFSS Form PDF"}</ModalTitle>
            <form
              onSubmit={handleSaveForm}
              style={{ display: "flex", flexDirection: "column", gap: "10px", margin: 0 }}
            >
              <StyledInput
                type="text"
                placeholder="Form Title"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                required
              />
              <StyledInput
                type="file"
                accept="application/pdf,.pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                required={!editingForm}
              />
              {editingForm?.pdfUrl && !pdfFile && (
                <MetaText>Current PDF: {editingForm.pdfUrl}</MetaText>
              )}
              <ModalActions>
                <CancelButton type="button" onClick={closeModal} disabled={saving}>
                  Cancel
                </CancelButton>
                <SaveButton type="submit" disabled={saving}>
                  {saving ? "Uploading..." : editingForm ? "Save Changes" : "Upload & Save"}
                </SaveButton>
              </ModalActions>
            </form>
          </ModalContainer>
        </ModalOverlay>
      )}
    </Container>
  );
}