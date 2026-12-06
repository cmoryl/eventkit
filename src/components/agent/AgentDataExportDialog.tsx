import React, { useEffect, useState } from "react";
import JSZip from "jszip";
import { Brain, Download, FileJson, FileSpreadsheet, LayoutTemplate, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  buildEventKitCsvFiles,
  buildEventKitJsonExport,
  deliverFile,
  type CustomTemplateExportRow,
  type EventKitExportSelection,
  type KnowledgeEntryExportRow,
} from "@/services/eventKitDataExportService";

interface AgentDataExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type ExportFormat = "json" | "csv";

interface PreparedExport {
  blob: Blob;
  filename: string;
  itemCount: number;
}

export const AgentDataExportDialog: React.FC<AgentDataExportDialogProps> = ({ open, onOpenChange }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [knowledgeEntries, setKnowledgeEntries] = useState<KnowledgeEntryExportRow[]>([]);
  const [customTemplates, setCustomTemplates] = useState<CustomTemplateExportRow[]>([]);
  const [includeKnowledge, setIncludeKnowledge] = useState(true);
  const [includeTemplates, setIncludeTemplates] = useState(true);
  const [format, setFormat] = useState<ExportFormat>("json");
  const [isLoading, setIsLoading] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<PreparedExport | null>(null);

  useEffect(() => {
    if (!open) {
      setPrepared(null);
      setLoadError(null);
      return;
    }
    if (!user?.id) {
      setKnowledgeEntries([]);
      setCustomTemplates([]);
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    setLoadError(null);
    setPrepared(null);

    Promise.all([
      supabase
        .from("ai_knowledge")
        .select("*")
        .or(`user_id.eq.${user.id},user_id.is.null`)
        .order("updated_at", { ascending: false }),
      supabase
        .from("deck_templates")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false }),
    ]).then(([knowledgeResult, templatesResult]) => {
      if (!active) return;
      if (knowledgeResult.error) throw knowledgeResult.error;
      if (templatesResult.error) throw templatesResult.error;
      setKnowledgeEntries(knowledgeResult.data || []);
      setCustomTemplates(templatesResult.data || []);
      setIsLoading(false);
    }).catch((error) => {
      if (!active) return;
      console.error("EventKIT export load failed:", error);
      setLoadError(error instanceof Error ? error.message : "Could not load your saved data.");
      setIsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [open, user?.id]);

  useEffect(() => {
    setPrepared(null);
  }, [includeKnowledge, includeTemplates, format, knowledgeEntries, customTemplates]);

  const prepareExport = async () => {
    const selection: EventKitExportSelection = {
      ...(includeKnowledge ? { knowledgeEntries } : {}),
      ...(includeTemplates ? { customTemplates } : {}),
    };
    if (selection.knowledgeEntries === undefined && selection.customTemplates === undefined) return;

    setIsPreparing(true);
    try {
      const now = new Date();
      const dateStamp = now.toISOString().slice(0, 10);
      const itemCount = (selection.knowledgeEntries?.length || 0) + (selection.customTemplates?.length || 0);
      let blob: Blob;
      let filename: string;

      if (format === "json") {
        blob = new Blob([buildEventKitJsonExport(selection, now.toISOString())], {
          type: "application/json;charset=utf-8",
        });
        filename = `eventkit-saved-data-${dateStamp}.json`;
      } else {
        const files = buildEventKitCsvFiles(selection, dateStamp);
        if (files.length === 1) {
          blob = new Blob([files[0].content], { type: "text/csv;charset=utf-8" });
          filename = files[0].filename;
        } else {
          const zip = new JSZip();
          files.forEach((file) => zip.file(file.filename, file.content));
          blob = await zip.generateAsync({ type: "blob" });
          filename = `eventkit-saved-data-csv-${dateStamp}.zip`;
        }
      }

      setPrepared({ blob, filename, itemCount });
    } catch (error) {
      console.error("EventKIT export preparation failed:", error);
      toast({
        title: "Couldn't prepare export",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPreparing(false);
    }
  };

  const downloadPrepared = () => {
    if (!prepared) return;
    void deliverFile(prepared.blob, prepared.filename)
      .then(() => toast({ title: "Export ready", description: prepared.filename }))
      .catch((error) => {
        console.error("EventKIT export download failed:", error);
        toast({ title: "Download failed", description: "Please try downloading the prepared file again.", variant: "destructive" });
      });
  };

  const hasSelection = includeKnowledge || includeTemplates;
  const canPrepare = Boolean(user?.id) && !isLoading && !loadError && hasSelection;

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !isPreparing && onOpenChange(nextOpen)}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" /> Export EventKIT data
          </DialogTitle>
          <DialogDescription>
            Download your accessible saved knowledge and your own custom presentation templates.
          </DialogDescription>
        </DialogHeader>

        {!user?.id ? (
          <div className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground">
            Sign in to export your saved EventKIT data.
          </div>
        ) : (
          <div className="space-y-5 py-1">
            <div className="space-y-2">
              <Label>Include</Label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/30">
                <Checkbox
                  checked={includeKnowledge}
                  onCheckedChange={(checked) => setIncludeKnowledge(checked === true)}
                  className="mt-0.5"
                />
                <Brain className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">Saved knowledge entries</span>
                  <span className="block text-xs text-muted-foreground">
                    Your entries and shared global knowledge · {isLoading ? "Loading…" : `${knowledgeEntries.length} available`}
                  </span>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/30">
                <Checkbox
                  checked={includeTemplates}
                  onCheckedChange={(checked) => setIncludeTemplates(checked === true)}
                  className="mt-0.5"
                />
                <LayoutTemplate className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">Custom templates</span>
                  <span className="block text-xs text-muted-foreground">
                    Your saved presentation templates · {isLoading ? "Loading…" : `${customTemplates.length} available`}
                  </span>
                </span>
              </label>
            </div>

            <div className="space-y-2">
              <Label>File format</Label>
              <RadioGroup value={format} onValueChange={(value) => setFormat(value as ExportFormat)} className="grid grid-cols-2 gap-2">
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm hover:bg-muted/30">
                  <RadioGroupItem value="json" />
                  <FileJson className="h-4 w-4 text-primary" /> JSON
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm hover:bg-muted/30">
                  <RadioGroupItem value="csv" />
                  <FileSpreadsheet className="h-4 w-4 text-primary" /> CSV
                </label>
              </RadioGroup>
              <p className="text-xs text-muted-foreground">
                {format === "json"
                  ? "One structured file with complete nested content."
                  : includeKnowledge && includeTemplates
                    ? "A ZIP containing a separate CSV for knowledge entries and templates."
                    : "One CSV with complete content serialized into cells."}
              </p>
            </div>

            {loadError && (
              <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                {loadError}
              </p>
            )}
            {!hasSelection && <p className="text-sm text-muted-foreground">Select at least one collection to export.</p>}
            {prepared && (
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm">
                <p className="font-medium">Your export is ready</p>
                <p className="break-all text-xs text-muted-foreground">
                  {prepared.filename} · {prepared.itemCount} {prepared.itemCount === 1 ? "record" : "records"}
                </p>
              </div>
            )}
          </div>
        )}

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isPreparing}>Close</Button>
          {prepared ? (
            <Button onClick={downloadPrepared}>
              <Download className="mr-2 h-4 w-4" /> Download
            </Button>
          ) : (
            <Button onClick={() => void prepareExport()} disabled={!canPrepare || isPreparing}>
              {isPreparing || isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              {isLoading ? "Loading data…" : isPreparing ? "Preparing…" : `Prepare ${format.toUpperCase()}`}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
