import { describe, expect, it } from "vitest";
import {
  buildEventKitCsvFiles,
  buildEventKitJsonExport,
  recordsToCsv,
  type CustomTemplateExportRow,
  type KnowledgeEntryExportRow,
} from "./eventKitDataExportService";

const knowledgeRow: KnowledgeEntryExportRow = {
  id: "knowledge-1",
  key: "brand_voice",
  knowledge_type: "style_preference",
  category: "Copy",
  value: { tone: ["warm", "direct"], rules: "Use short, clear sentences" },
  confidence_score: 0.9,
  success_rate: 0.8,
  usage_count: 4,
  user_id: "user-1",
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-02T00:00:00.000Z",
};

const templateRow: CustomTemplateExportRow = {
  id: "template-1",
  user_id: "user-1",
  name: "Launch, leadership update",
  description: "A reusable deck",
  source_kind: "deck",
  palette: { bg: "#002F49", accent: "#139DD8" },
  theme_prompt: "Clean and editorial",
  content: { slides: [{ title: "Hello", body: "Line one\nLine two" }] },
  thumbnail: null,
  is_shared: false,
  created_at: "2026-01-03T00:00:00.000Z",
  updated_at: "2026-01-04T00:00:00.000Z",
};

describe("EventKIT saved-data exports", () => {
  it("exports complete knowledge entries and custom templates in one JSON bundle", () => {
    const output = JSON.parse(buildEventKitJsonExport({
      knowledgeEntries: [knowledgeRow],
      customTemplates: [templateRow],
    }, "2026-02-01T12:00:00.000Z"));

    expect(output.application).toBe("EventKIT");
    expect(output.exported_at).toBe("2026-02-01T12:00:00.000Z");
    expect(output.knowledge_entries[0].value).toEqual(knowledgeRow.value);
    expect(output.custom_templates[0].content).toEqual(templateRow.content);
    expect(output.counts).toEqual({ knowledge_entries: 1, custom_templates: 1 });
  });

  it("omits unselected collections from JSON", () => {
    const output = JSON.parse(buildEventKitJsonExport({ customTemplates: [templateRow] }, "2026-02-01T12:00:00.000Z"));
    expect(output.knowledge_entries).toBeUndefined();
    expect(output.custom_templates).toHaveLength(1);
    expect(output.counts).toEqual({ custom_templates: 1 });
  });

  it("preserves nested content, commas, quotes, and line breaks in CSV", () => {
    const files = buildEventKitCsvFiles({
      knowledgeEntries: [knowledgeRow],
      customTemplates: [templateRow],
    }, "2026-02-01");

    expect(files.map((file) => file.filename)).toEqual([
      "eventkit-knowledge-entries-2026-02-01.csv",
      "eventkit-custom-templates-2026-02-01.csv",
    ]);
    expect(files[0].content).toContain('"{""tone"":[""warm"",""direct""],""rules"":""Use short, clear sentences""}"');
    expect(files[1].content).toContain('"Launch, leadership update"');
    expect(files[1].content).toContain('""body"":""Line one\\nLine two""');
  });

  it("neutralizes formula-like text without changing negative numeric values", () => {
    const csv = recordsToCsv([{ text: "=SUM(A1:A2)", score: -4 }], ["text", "score"]);
    expect(csv).toContain('"\'=SUM(A1:A2)","-4"');
  });

  it("keeps useful headers when a selected collection is empty", () => {
    const [file] = buildEventKitCsvFiles({ knowledgeEntries: [] }, "2026-02-01");
    expect(file.content).toContain('"id","key","knowledge_type"');
    expect(file.content.trim().split("\r\n")).toHaveLength(1);
  });
});
