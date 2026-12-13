"use client";
import PhoneInput from "react-phone-number-input/min";
import "react-phone-number-input/style.css";

/** Phone input with country picker, loaded as its own chunk (the phone-number metadata is large). Flags are self-hosted. */
export default function PhoneField({
  value,
  onChange,
  onBlur,
  country,
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  country?: string;
  invalid: boolean;
}) {
  return (
    <PhoneInput
      id="q-phone"
      flagUrl="/flags/{XX}.svg"
      international
      defaultCountry={country as never}
      value={value}
      onChange={(v) => onChange(v ?? "")}
      onBlur={onBlur}
      placeholder="+92 300 1234567"
      aria-invalid={invalid}
    />
  );
}
