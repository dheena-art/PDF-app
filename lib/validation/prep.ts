export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MIN_NOTES_LENGTH = 30;
export const MAX_NOTES_LENGTH = 25000;

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  warning?: string;
  fileName?: string;
  fileSizeLabel?: string;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validatePdfFile(file: File | null): FileValidationResult {
  if (!file) {
    return { valid: false, error: "No file selected. Choose a PDF file or paste your notes instead." };
  }

  const isPdfMime = file.type === "application/pdf";
  const isPdfExt = file.name.toLowerCase().endsWith(".pdf");

  if (!isPdfMime && !isPdfExt) {
    return {
      valid: false,
      error: `Unsupported file "${file.name}". Please upload a text-based PDF (.pdf) or paste your notes.`
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: `The file "${file.name}" appears to be empty (0 bytes). Please select a valid lab manual PDF.`
    };
  }

  if (file.size > MAX_PDF_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size (${formatBytes(file.size)}) exceeds the 10 MB limit. Upload a shorter section or paste the experiment text.`
    };
  }

  const warning = file.name.toLowerCase().includes("scan")
    ? "This filename suggests it may be a scanned PDF. Scanned image-only PDFs cannot be text-extracted reliably—if text extraction fails in Milestone 2, you can paste the text directly."
    : undefined;

  return {
    valid: true,
    warning,
    fileName: file.name,
    fileSizeLabel: formatBytes(file.size)
  };
}

export interface PrepInputValidation {
  valid: boolean;
  errors: Record<string, string>;
}

export function validatePrepSessionInput(params: {
  subject: string;
  experimentName: string;
  inputMode: "pdf" | "notes";
  file: File | null;
  notes: string;
}): PrepInputValidation {
  const errors: Record<string, string> = {};

  if (!params.subject.trim()) {
    errors.subject = "Please select or enter your engineering subject.";
  }

  if (params.experimentName.trim().length < 3) {
    errors.experimentName = "Please enter the experiment or topic name (at least 3 characters).";
  }

  if (params.inputMode === "pdf") {
    const fileRes = validatePdfFile(params.file);
    if (!fileRes.valid && fileRes.error) {
      errors.file = fileRes.error;
    }
  } else {
    const trimmed = params.notes.trim();
    if (!trimmed) {
      errors.notes = "Please paste your lab manual notes or switch to PDF upload.";
    } else if (trimmed.length < MIN_NOTES_LENGTH) {
      errors.notes = `Please paste at least ${MIN_NOTES_LENGTH} characters of lab notes so the preparation kit has enough context.`;
    } else if (trimmed.length > MAX_NOTES_LENGTH) {
      errors.notes = `Notes exceed ${MAX_NOTES_LENGTH.toLocaleString()} characters. Please focus on one experiment at a time.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}
