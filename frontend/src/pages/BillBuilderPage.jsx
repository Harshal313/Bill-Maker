import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import BillForm from "@/components/BillForm";
import BillPreview from "@/components/BillPreview";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createBill, updateBill } from "@/services/billApi";
import { computeTotals, createInitialBillData, toEditableData, toPayload } from "@/utils/billMath";
import { downloadBillAsPdf } from "@/utils/pdf";

const BillBuilderPage = () => {
  const location = useLocation();
  const previewRef = useRef(null);
  const [templateMode, setTemplateMode] = useState("classic");
  const [billData, setBillData] = useState(createInitialBillData());
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const totals = useMemo(() => computeTotals(billData), [billData]);

  useEffect(() => {
    if (!location.state?.selectedBill) return;

    const selectedBill = location.state.selectedBill;
    setBillData(toEditableData(selectedBill));
    setTemplateMode(selectedBill.template_mode || "classic");
    setIsReviewMode(true);
  }, [location.state]);

  const onFieldChange = (field, value) => {
    setBillData((current) => ({ ...current, [field]: value }));
  };

  const onStartReview = () => {
    if (!billData.customer_name || !billData.vehicle_number) {
      toast.error("Please enter Name and Vehicle Number before preview.");
      return;
    }
    setIsReviewMode(true);
    toast.success("Bill preview is ready. You can edit or save now.");
  };

  const onNewBill = () => {
    setBillData(createInitialBillData());
    setTemplateMode("classic");
    setIsReviewMode(false);
  };

  const onSaveAndDownload = async () => {
    setIsSaving(true);
    try {
      const payload = toPayload(billData, templateMode);
      const savedBill = billData.id ? await updateBill(billData.id, payload) : await createBill(payload);
      setBillData(toEditableData(savedBill));

      await downloadBillAsPdf(previewRef.current, `challan-${savedBill.challan_no}.pdf`);
      toast.success("Bill saved and downloaded successfully.");
    } catch (error) {
      console.error(error);
      toast.error("Unable to save bill. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" data-testid="bill-builder-page">
      <section className="space-y-6 lg:col-span-5">
        <Card className="border-primary/10 bg-white/90 p-4" data-testid="template-mode-card">
          <CardContent className="space-y-3 p-1">
            <p className="font-manrope text-sm font-semibold" data-testid="template-mode-title">
              Bill Template Mode (A5)
            </p>
            <div className="flex gap-2" data-testid="template-mode-toggle-group">
              <Button
                variant={templateMode === "classic" ? "default" : "outline"}
                onClick={() => setTemplateMode("classic")}
                data-testid="template-classic-button"
                className="transition-colors duration-200"
              >
                Classic
              </Button>
              <Button
                variant={templateMode === "modern" ? "default" : "outline"}
                onClick={() => setTemplateMode("modern")}
                data-testid="template-modern-button"
                className="transition-colors duration-200"
              >
                Modern
              </Button>
            </div>
          </CardContent>
        </Card>

        <BillForm billData={billData} onFieldChange={onFieldChange} totals={totals} disabled={isSaving} />

        <Card className="no-print border-primary/10 bg-white/90" data-testid="review-actions-card">
          <CardContent className="flex flex-wrap items-center gap-3 p-4">
            {!isReviewMode ? (
              <Button onClick={onStartReview} data-testid="complete-bill-button">
                Complete Bill
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => setIsReviewMode(false)} data-testid="edit-bill-button">
                  Edit Bill
                </Button>
                <Button onClick={onSaveAndDownload} disabled={isSaving} data-testid="save-download-button">
                  {isSaving ? "Saving..." : "Save & Download PDF"}
                </Button>
                <Button variant="secondary" onClick={onNewBill} data-testid="new-bill-button">
                  New Bill
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4 lg:sticky lg:top-8 lg:col-span-7 lg:h-fit">
        <p className="no-print text-sm text-muted-foreground" data-testid="preview-helper-text">
          Fill form, click "Complete Bill", review the A5 bill, then edit or save.
        </p>
        <BillPreview billData={billData} totals={totals} templateMode={templateMode} previewRef={previewRef} />
      </section>
    </div>
  );
};

export default BillBuilderPage;