import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Label from "@/components/ui/label";
import Select, {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { paymentOptions } from "./_select-payment";
import {
  DEFAULT_AMT_CONVERSIONS,
  getPrimaryConversionIcon,
  getSecondaryConversionIcon,
} from "@/types/conversions";
import type { AmtConversions, Conversions } from "@/types/conversions";
import Button from "@/components/ui/button";
import { transactionValidation, type TransactionValidation } from "@/validations/transaction-validation";

type Direction = "pay" | "receive";
type ConversionVariant = "primary" | "secondary";

const CONVERSION_KEYS = Object.keys(
  DEFAULT_AMT_CONVERSIONS
) as Conversions[];

const INITIAL_CONVERSION = CONVERSION_KEYS[0];
const INITIAL_RATE =
  DEFAULT_AMT_CONVERSIONS[INITIAL_CONVERSION as keyof AmtConversions];

function ConversionSelect({
  variant,
  value,
  onChange,
}: {
  variant: ConversionVariant;
  value?: Conversions;
  onChange: (value: Conversions) => void;
}) {
  const renderLabel = (conv: Conversions, mode: "trigger" | "item") => {
    const icon =
      variant === "primary"
        ? getPrimaryConversionIcon(conv)
        : getSecondaryConversionIcon(conv);

    const [from, to] = conv.toUpperCase().split("-");
    const text =
      mode === "item"
        ? `${from} - ${to}`
        : variant === "primary"
          ? from
          : to;

    return (
      <span className="inline-flex items-center gap-1.5 sm:gap-2">
        {icon}
        <span className="font-outfit text-xs sm:text-sm font-medium">
          {text}
        </span>
      </span>
    );
  };

  return (
    <Select
      value={value}
      onValueChange={(v) => onChange(v as Conversions)}
      className="w-auto rounded-full border-none bg-gray-100 focus-within:ring-0"
    >
      <SelectTrigger className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-gray-200 bg-gray-100">
        {value ? (
          renderLabel(value, "trigger")
        ) : (
          <SelectValue
            placeholder="Select"
            className="flex items-center justify-between gap-1.5 sm:gap-2"
          />
        )}
      </SelectTrigger>
      <SelectContent isSearchable className="mt-2 rounded-xl sm:rounded-2xl shadow-lg w-max">
        {CONVERSION_KEYS.map((key) => (
          <SelectItem key={key} value={key}>
            {renderLabel(key, "item")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default function CryptoCashDisplay() {
  const navigate = useNavigate();
  const [conversion, setConversion] = useState<Conversions>(INITIAL_CONVERSION);
  const [amountPay, setAmountPay] = useState<string>("1.00");
  const [amountReceive, setAmountReceive] = useState<string>(
    (1 * INITIAL_RATE).toFixed(2)
  );
  const [payFrom, setPayFrom] = useState<string>("");
  const [payTo, setPayTo] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof TransactionValidation, string>>>({});

  const getRate = (conv: Conversions) => {
    return DEFAULT_AMT_CONVERSIONS[conv as keyof AmtConversions];
  };

  const handleAmountChange = (value: string, direction: Direction) => {
    if (direction === "pay") {
      setAmountPay(value);
    } else {
      setAmountReceive(value);
    }

    const rate = getRate(conversion);
    const numeric = parseFloat(value.replace(/,/g, ""));

    if (!rate || Number.isNaN(numeric)) return;

    if (direction === "pay") {
      const receive = numeric * rate;
      setAmountReceive(receive.toFixed(2));
    } else {
      const pay = numeric / rate;
      setAmountPay(pay.toFixed(2));
    }
  };

  const handleConversionChange = (next: Conversions) => {
    setConversion(next);

    const rate = getRate(next);
    const base = parseFloat(amountPay.replace(/,/g, ""));

    if (!rate || Number.isNaN(base)) return;

    setAmountReceive((base * rate).toFixed(2));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const formData: TransactionValidation = {
      to_pay: amountPay.replace(/,/g, ""),
      to_receive: amountReceive.replace(/,/g, ""),
      pay_from: payFrom,
      pay_to: payTo,
    };

    try {
      await transactionValidation.parseAsync(formData);
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate("/success");
    } catch (error: any) {
      const newErrors: Partial<Record<keyof TransactionValidation, string>> = {};
      if (error.issues) {
        error.issues.forEach((issue: any) => {
          const field = issue.path[0] as keyof TransactionValidation;
          if (field) {
            newErrors[field] = issue.message;
          }
        });
      }
      setErrors(newErrors);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-3 sm:space-y-4 px-4 sm:px-6">
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        <div className="w-full flex flex-col">
          <div className="w-full flex items-end justify-between p-4 sm:p-6 border border-gray-200 rounded-2xl sm:rounded-3xl">
            <aside className="space-y-1.5 sm:space-y-2 flex-1 min-w-0 mr-2">
              <h5 className="font-outfit font-normal opacity-60 text-xs sm:text-sm">
                <span className="sm:hidden">Pay</span>
                <span className="hidden sm:inline">You pay</span>
              </h5>
              <input
                type="text"
                value={amountPay}
                onChange={(e) => handleAmountChange(e.target.value, "pay")}
                className="text-lg sm:text-xl font-medium font-outfit outline-none border-none bg-transparent w-full"
              />
            </aside>
            <ConversionSelect
              variant="primary"
              value={conversion}
              onChange={handleConversionChange}
            />
          </div>
          {errors.to_pay && <p className="text-red-600 text-sm mt-1">{errors.to_pay}</p>}
        </div>

        <div className="w-full flex flex-col">
          <div className="w-full flex items-end justify-between p-4 sm:p-6 border border-gray-200 rounded-2xl sm:rounded-3xl">
            <aside className="space-y-1.5 sm:space-y-2 flex-1 min-w-0 mr-2">
              <h5 className="font-outfit font-normal opacity-60 text-xs sm:text-sm">
                <span className="sm:hidden">Receive</span>
                <span className="hidden sm:inline">You receive</span>
              </h5>
              <input
                type="text"
                value={amountReceive}
                onChange={(e) => handleAmountChange(e.target.value, "receive")}
                className="text-lg sm:text-xl font-medium font-outfit outline-none border-none bg-transparent w-full"
              />
            </aside>
            <ConversionSelect
              variant="secondary"
              value={conversion}
              onChange={handleConversionChange}
            />
          </div>
          {errors.to_receive && <p className="text-red-600 text-sm mt-1">{errors.to_receive}</p>}
        </div>

        <div className="w-full flex flex-col gap-1.5 sm:gap-2">
          <Label className="text-sm sm:text-base">Pay From</Label>
          <Select
            value={payFrom}
            onValueChange={setPayFrom}
            className="rounded-2xl sm:rounded-4xl"
          >
            <SelectTrigger className="py-3 sm:py-4 text-sm sm:text-base">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {paymentOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.pay_from && <p className="text-red-600 text-sm mt-1">{errors.pay_from}</p>}
        </div>

        <div className="w-full flex flex-col gap-1.5 sm:gap-2">
          <Label className="text-sm sm:text-base">Pay To</Label>
          <Select
            value={payTo}
            onValueChange={setPayTo}
            className="rounded-2xl sm:rounded-4xl"
          >
            <SelectTrigger className="py-3 sm:py-4 text-sm sm:text-base">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {paymentOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.pay_to && <p className="text-red-600 text-sm mt-1">{errors.pay_to}</p>}
        </div>

        <Button type="submit" disabled={loading} className="w-full rounded-full py-6 text-sm sm:text-base">
          {loading ? "Processing..." : "Convert Now"}
        </Button>
      </form>
    </section>
  );
}
