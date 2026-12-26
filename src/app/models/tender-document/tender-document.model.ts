// Aligné sur TenderDocumentResponseDTO / TenderDocumentRequestDTO
export interface TenderDocument {
    id: number;
    fileName: string;
    fileType: string;
    fileUrl: string;
    tenderId?: number; // pas encore renvoyé par le backend (voir ticket TF-102)
}

export interface TenderDocumentRequest {
    fileName: string;
    fileType: string;
    fileUrl: string;
    tenderId: number;
}
