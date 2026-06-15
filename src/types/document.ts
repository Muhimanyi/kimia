export type DocumentMode = 'letter' | 'logistic';

export interface TableColumn {
  id: string;
  label: string;
  key: string;
  width?: string;
}

export interface DocumentMetadata {
  docNumber: string;
  date: string;
  recipientName: string;
  recipientAddress: string;
  subject: string;
  references?: string; // New field for document references
}

export interface DocumentState {
  mode: DocumentMode;
  metadata: DocumentMetadata;
  content: string; // Used for Letter mode
  tableColumns: TableColumn[];
  tableData: any[]; // Changed to any[] to support dynamic columns
}
