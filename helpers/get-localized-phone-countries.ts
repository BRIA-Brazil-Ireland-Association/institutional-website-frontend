import {
  phoneCountries,
  suggestedPhoneCountries,
  type PhoneCountry,
} from "@/libs/phone-countries";

export type PhoneCountryOption = {
  iso: string;
  label: string;
  value: string;
};

const getRegionNames = (locale: string) => {
  try {
    return new Intl.DisplayNames([locale], { type: "region" });
  } catch {
    return null;
  }
};

export const getLocalizedPhoneCountries = (locale: string) => {
  const regionNames = locale === "en" ? null : getRegionNames(locale);

  const toOption = ({ code, iso, name }: PhoneCountry): PhoneCountryOption => {
    const localizedName = regionNames?.of(iso);
    const displayName =
      localizedName && localizedName !== iso ? localizedName : name;

    return { iso, label: `${displayName} (${code})`, value: code };
  };

  const all = phoneCountries.map(toOption);

  if (regionNames) {
    all.sort((a, b) => a.label.localeCompare(b.label, locale));
  }

  return { all, suggested: suggestedPhoneCountries.map(toOption) };
};
