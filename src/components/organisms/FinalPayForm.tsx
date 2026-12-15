import type { FormEvent } from "react";
import type { FinalPay } from "../../domain/employees";
import { formatDate, formatNaira } from "../../domain/format";
import { Button } from "../atoms/Button";
import { TextInput } from "../atoms/TextInput";
import { FormField } from "../molecules/FormField";

export const FINAL_PAY_NOTE =
  "Final pay will be paid when salaries are paid, except where stated otherwise by Management.";

interface FinalPayFormProps {
  finalPay: FinalPay;
  onSave: (finalPay: FinalPay) => void;
}

export function FinalPayForm({ finalPay, onSave }: FinalPayFormProps) {
  const saved = finalPay.amount !== null && finalPay.payDate !== "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSave({
      amount: Number(data.get("amount")),
      payDate: String(data.get("payDate")),
    });
  }

  return (
    <form className="final-pay" onSubmit={handleSubmit}>
      <div className="final-pay-head">
        <h4>Final pay</h4>
        {saved && (
          <span className="saved-amount">
            {formatNaira(finalPay.amount)} on {formatDate(finalPay.payDate)}
          </span>
        )}
      </div>
      <div className="final-pay-fields">
        <FormField label="Amount (NGN)">
          <TextInput
            entry
            type="number"
            name="amount"
            min={0}
            step={0.01}
            inputMode="decimal"
            placeholder="e.g. 450000"
            defaultValue={finalPay.amount ?? ""}
            required
          />
        </FormField>
        <FormField label="Pay date">
          <TextInput
            entry
            type="date"
            name="payDate"
            defaultValue={finalPay.payDate}
            required
          />
        </FormField>
        <Button type="submit" variant="secondary">
          {saved ? "Update final pay" : "Save final pay"}
        </Button>
      </div>
      <p className="note">{FINAL_PAY_NOTE}</p>
    </form>
  );
}
