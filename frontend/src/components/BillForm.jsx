import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const BillForm = ({ billData, onFieldChange, totals, disabled }) => {
  const renderInput = (id, label, type = "text", step = undefined) => (
    <div className="space-y-2">
      <Label htmlFor={id} data-testid={`${id}-label`}>
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        step={step}
        value={billData[id]}
        disabled={disabled}
        onChange={(event) => onFieldChange(id, event.target.value)}
        data-testid={`${id}-input`}
      />
    </div>
  );

  return (
    <Card className="card-rise border-primary/10 bg-white/90">
      <CardHeader>
        <CardTitle className="font-manrope text-xl" data-testid="bill-form-title">
          Enter Purchase Challan Details
        </CardTitle>
      </CardHeader>

      <CardContent>
        <fieldset className="space-y-6" disabled={disabled}>
          <div className="grid gap-4 sm:grid-cols-2">
            {renderInput("challan_no", "Challan No")}
            {renderInput("date", "Date", "date")}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {renderInput("customer_name", "Name")}
            {renderInput("city", "City")}
          </div>

          {renderInput("vehicle_number", "Vehicle Number")}

          <div className="grid gap-4 sm:grid-cols-2">
            {renderInput("net_fruit_kg", "Net Fruit (Kg)", "number", "0.01")}
            {renderInput("box_kg", "Kg Box", "number", "0.01")}
            {renderInput("leaf_kg", "Kg Leaf", "number", "0.01")}
            {renderInput("c_class_kg", "Kg C-Class / तुट", "number", "0.01")}
            {renderInput("seven_percent_kg", "Kg 7% डंडा", "number", "0.01")}
            {renderInput("rate_per_kg", "Rate (Rs.)", "number", "0.01")}
            {renderInput("deduction_amount", "Deduction (Rs.)", "number", "0.01")}
          </div>
        </fieldset>

        <div className="mt-6 rounded-md border border-dashed border-primary/30 bg-secondary/30 p-4">
          <h3 className="mb-3 font-manrope text-base font-semibold" data-testid="auto-calculation-title">
            Auto Calculations
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <p data-testid="subtotal-kg-label">Subtotal (Kg)</p>
            <p className="text-right font-semibold" data-testid="subtotal-kg-value">
              {totals.subtotal_kg}
            </p>
            <p data-testid="total-kg-label">Total (Kg)</p>
            <p className="text-right font-semibold" data-testid="total-kg-value">
              {totals.total_kg}
            </p>
            <p data-testid="gross-amount-label">Gross Amount (Rs.)</p>
            <p className="text-right font-semibold" data-testid="gross-amount-value">
              {totals.gross_amount}
            </p>
            <p data-testid="final-amount-label">Final Amount (Rs.)</p>
            <p className="text-right text-lg font-bold text-primary" data-testid="final-amount-value">
              {totals.total_amount}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BillForm;