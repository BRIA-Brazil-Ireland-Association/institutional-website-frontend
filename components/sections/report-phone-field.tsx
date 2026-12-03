"use client";

import { ReportFormField } from "@/components/sections/report-form-field";
import { reportInputClassName } from "@/components/sections/report-styles";
import type { PhoneCountryOption } from "@/helpers/get-localized-phone-countries";
import { defaultPhoneCode } from "@/libs/phone-countries";
import { useState } from "react";

type ReportPhoneFieldProps = {
  allCountries: PhoneCountryOption[];
  allLabel: string;
  codeLabel: string;
  hasError?: boolean;
  label: string;
  optionalLabel: string;
  placeholder: string;
  suggestedCountries: PhoneCountryOption[];
  suggestedLabel: string;
};

const CountryOption = ({ label, value }: PhoneCountryOption) => (
  <option value={value}>{label}</option>
);

export const ReportPhoneField = ({
  allCountries,
  allLabel,
  codeLabel,
  hasError,
  label,
  optionalLabel,
  placeholder,
  suggestedCountries,
  suggestedLabel,
}: ReportPhoneFieldProps) => {
  const [code, setCode] = useState(defaultPhoneCode);

  return (
    <ReportFormField
      hasError={hasError}
      htmlFor="f-phone"
      label={label}
      optionalLabel={optionalLabel}
    >
      <div className="flex items-center gap-3">
        <span className="border-report-rule text-report-ink after:border-report-green focus-within:outline-report-cyan relative inline-flex flex-none items-center gap-2 border-r-[1.5px] py-1 pr-3 pb-0.5 text-base leading-[1.4] after:-mt-[3px] after:size-1.5 after:rotate-45 after:border-r-2 after:border-b-2 after:content-[''] focus-within:rounded-xs focus-within:outline-3 focus-within:outline-offset-3">
          <span aria-hidden="true">{code}</span>
          <select
            aria-label={codeLabel}
            className="absolute inset-0 w-full cursor-pointer p-0 opacity-0"
            defaultValue={defaultPhoneCode}
            id="f-phone-code"
            name="phone_code"
            onChange={(event) => setCode(event.target.value)}
          >
            <optgroup label={suggestedLabel}>
              {suggestedCountries.map((country) => (
                <CountryOption key={country.iso} {...country} />
              ))}
            </optgroup>
            <optgroup label={allLabel}>
              {allCountries.map((country) => (
                <CountryOption key={country.iso} {...country} />
              ))}
            </optgroup>
          </select>
        </span>
        <input
          autoComplete="tel-national"
          className={`${reportInputClassName} min-w-0 flex-1`}
          id="f-phone"
          inputMode="tel"
          name="phone_number"
          placeholder={placeholder}
          type="tel"
        />
      </div>
    </ReportFormField>
  );
};
