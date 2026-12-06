import type { Tables } from "@/integrations/supabase/types";

export type KnowledgeEntryExportRow = Tables<"ai_knowledge">;
export type CustomTemplateExportRow = Tables<"deck_templates">;

export interface EventKitExportSelection {
  knowledgeEntries?: KnowledgeEntryExportRow[];
  customTemplates?: CustomTemplateExportRow[];
}

export interface CsvExportFile {
  filename: string;
  content: string;
}

const KNOWLEDGE_COLUMNS: Array<keyof KnowledgeEntryExportRow> = [
  "id",
  "key",
  "knowledge_type",
  "category",
  "value",
  "confidence_score",
  "success_rate",
  "usage_count",
  "user_id",
  "created_at",
  "updated_at",
];

const TEMPLATE_COLUMNS: Array<keyof CustomTemplateExportRow> = [
  "id",
  "user_id",
  "name",
  "description",
  "source_kind",
  "palette",
  "theme_prompt",
  "content",
  "thumbnail",
  "is_shared",
  "created_at",
  "updated_at",
];

const serializeCell = (value: unknown): string => {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

/** Prevent spreadsheet programs from evaluating user-authored text as a formula. */
const neutralizeSpreadsheetFormula = (value: string): string =>
  /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;

const escapeCsvCell = (value: unknown): string => {
  const serialized = typeof value === "string" ? neutralizeSpreadsheetFormula(value) : serializeCell(value);
  return `"${serialized.replace(/"/g, '""')}"`;
};

export const recordsToCsv = <T extends Record<string, unknown>>(
  rows: T[],
  columns: Array<keyof T>,
): string => {
  const header = columns.map((column) => escapeCsvCell(String(column))).join(",");
  const body = rows.map((row) => columns.map((column) => escapeCsvCell(row[column])).join(","));
  return `\uFEFF${[header, ...body].join("\r\n")}\r\n`;
};

export const buildEventKitJsonExport = (
  selection: EventKitExportSelection,
  exportedAt: string,
): string => {
  const payload: Record<string, unknown> = {
    application: "EventKIT",
    schema_version: 1,
    exported_at: exportedAt,
  };

  if (selection.knowledgeEntries !== undefined) {
    payload.knowledge_entries = selection.knowledgeEntries;
  }
  if (selection.customTemplates !== undefined) {
    payload.custom_templates = selection.customTemplates;
  }

  payload.counts = {
    ...(selection.knowledgeEntries !== undefined
      ? { knowledge_entries: selection.knowledgeEntries.length }
      : {}),
    ...(selection.customTemplates !== undefined
      ? { custom_templates: selection.customTemplates.length }
      : {}),
  };

  return JSON.stringify(payload, null, 2);
};

export const buildEventKitCsvFiles = (
  selection: EventKitExportSelection,
  dateStamp: string,
): CsvExportFile[] => {
  const files: CsvExportFile[] = [];

  if (selection.knowledgeEntries !== undefined) {
    files.push({
      filename: `eventkit-knowledge-entries-${dateStamp}.csv`,
      content: recordsToCsv(selection.knowledgeEntries, KNOWLEDGE_COLUMNS),
    });
  }
  if (selection.customTemplates !== undefined) {
    files.push({
      filename: `eventkit-custom-templates-${dateStamp}.csv`,
      content: recordsToCsv(selection.customTemplates, TEMPLATE_COLUMNS),
    });
  }

  return files;
};

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Uses the native share sheet on touch devices when supported, including Save to Files on iOS. */
export async function deliverFile(blob: Blob, filename: string) {
  const file = new File([blob], filename, { type: blob.type });
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (error) {
      if ((error as DOMException).name === "AbortError") return;
    }
  }
  downloadBlob(blob, filename);
}
