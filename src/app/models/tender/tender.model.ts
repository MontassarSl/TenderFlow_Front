// Aligné sur TenderResponseDTO / TenderRequestDTO du backend
export interface Tender {
    id: number;
    reference: string;
    title: string;
    description: string | null;
    statusLabel: string | null;
    publicationDate: string | null; // yyyy-MM-dd
    deadlineDate: string | null;    // yyyy-MM-dd
    createdBy: string | null;
    documentNames: string[] | null;
}

export interface TenderRequest {
    reference: string;
    title: string;
    description: string;
    statusLabel: string;
    publicationDate: string | null;
    deadlineDate: string | null;
    createdBy: string;
}

// Aligné sur StatusDocumentCountDTO
export interface StatusDocumentCount {
    statusName: string;
    documentCount: number;
}
