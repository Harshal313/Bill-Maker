const BillPreview = ({ billData, totals, templateMode, previewRef }) => {
  const isClassic = templateMode === "classic";

  return (
    <div
      ref={previewRef}
      className={`a5-sheet overflow-hidden border bg-white p-6 shadow-2xl ${
        isClassic ? "border-black font-courier" : "rounded-md border-primary/20 font-manrope"
      }`}
      data-testid="bill-preview-sheet"
    >
      <header
        className={`mb-4 border-b pb-4 ${isClassic ? "border-black" : "border-primary/30"}`}
        style={
          isClassic
            ? {}
            : {
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(27,77,62,0.08), transparent 35%), radial-gradient(circle at 88% 18%, rgba(224,122,95,0.12), transparent 30%)",
              }
        }
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-manrope text-2xl font-extrabold text-primary" data-testid="preview-company-name">
              Bill Shreya Enterprises Fruit Suppliers
            </p>
            <p className="text-xs text-muted-foreground" data-testid="preview-company-address">
              Plot Area, Near BSNL Office, SAVADA Dist. Jalgaon | 7020482695, 7020179515
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-wide" data-testid="preview-bill-type">
              Purchase Challan
            </p>
          </div>
          <div className="text-right text-sm">
            <p data-testid="preview-challan-number-label">No.</p>
            <p className="font-bold text-red-600" data-testid="preview-challan-number-value">
              {billData.challan_no}
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-2 text-sm" data-testid="preview-customer-section">
        <div className="grid grid-cols-2 gap-2">
          <p data-testid="preview-name-value">Name: {billData.customer_name || "-"}</p>
          <p className="text-right" data-testid="preview-date-value">
            Date: {billData.date}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <p data-testid="preview-city-value">City: {billData.city || "-"}</p>
          <p className="text-right" data-testid="preview-vehicle-value">
            Vehicle: {billData.vehicle_number || "-"}
          </p>
        </div>
      </section>

      <section className="mt-6 space-y-2 text-sm" data-testid="preview-weights-section">
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-net-fruit-row">
          <span>Net Fruit</span>
          <span>{billData.net_fruit_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-box-row">
          <span>Kg Box</span>
          <span>{billData.box_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-leaf-row">
          <span>Kg Leaf</span>
          <span>{billData.leaf_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1 font-semibold" data-testid="preview-subtotal-row">
          <span>Total</span>
          <span>{totals.subtotal_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-c-class-row">
          <span>Kg C-Class / तुट</span>
          <span>{billData.c_class_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-seven-percent-row">
          <span>Kg 7% डंडा</span>
          <span>{billData.seven_percent_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1 font-semibold" data-testid="preview-total-kg-row">
          <span>Total</span>
          <span>{totals.total_kg} Kg</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-rate-row">
          <span>Rate</span>
          <span>{billData.rate_per_kg} Rs.</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-gross-row">
          <span>Total</span>
          <span>{totals.gross_amount} Rs.</span>
        </div>
        <div className="flex items-center justify-between border-b py-1" data-testid="preview-deduction-row">
          <span>Deduction</span>
          <span>- {billData.deduction_amount} Rs.</span>
        </div>
      </section>

      <section className="mt-6 border-t pt-4" data-testid="preview-total-section">
        <div className="flex items-center justify-between text-lg font-extrabold">
          <span data-testid="preview-total-amount-label">Total Amount</span>
          <span className="text-primary" data-testid="preview-total-amount-value">
            Rs. {totals.total_amount}
          </span>
        </div>
      </section>

      <footer className="mt-12 flex justify-end border-t pt-4 text-xs" data-testid="preview-signature-section">
        <p data-testid="preview-signatory-text">For Bill Shreya Enterprises</p>
      </footer>
    </div>
  );
};

export default BillPreview;