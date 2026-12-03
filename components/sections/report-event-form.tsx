"use client";

import ArrowRightIcon from "@/components/Icons/ArrowRightIcon";
import CheckIcon from "@/components/Icons/CheckIcon";
import LockSimpleIcon from "@/components/Icons/LockSimpleIcon";
import { ReportFormCheckbox } from "@/components/sections/report-form-checkbox";
import { ReportFormField } from "@/components/sections/report-form-field";
import { ReportHoneypot } from "@/components/sections/report-honeypot";
import { ReportPhoneField } from "@/components/sections/report-phone-field";
import { ReportStatusMessage } from "@/components/sections/report-status-message";
import {
  reportButtonClassName,
  reportCardClassName,
  reportInputClassName,
} from "@/components/sections/report-styles";
import { Button } from "@/components/ui/button";
import { DefaultCard } from "@/components/ui/default-card";
import type { PhoneCountryOption } from "@/helpers/get-localized-phone-countries";
import { getReportTracking } from "@/helpers/get-report-tracking";
import { Link } from "@/i18n/navigation";
import { z } from "@/libs/validation";
import {
  useEventInterestMutation,
  useEventRsvpMutation,
} from "@/services/api/report";
import type {
  ReportEventPageContent,
  ReportEventVariant,
} from "@/services/report";
import { useState, type FormEvent } from "react";

const PHONE_NUMBER = /^[0-9 ().-]{4,30}$/;

const eventFormSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().min(1).max(254).email(),
  phone_code: z.string().max(5),
  phone_number: z
    .string()
    .trim()
    .refine((value) => value === "" || PHONE_NUMBER.test(value)),
  consent: z.literal("on"),
  updates: z.literal("on").optional(),
  website: z.string().max(200),
});

const getEventFormSchema = (isRsvp: boolean) =>
  eventFormSchema.extend({
    institution: isRsvp
      ? z.string().trim().min(1).max(200)
      : z.string().trim().max(200).optional(),
  });

type EventFormErrors = Partial<Record<string, boolean>>;

export const ReportEventForm = ({
  allCountries,
  content,
  locale,
  suggestedCountries,
  variant,
}: {
  allCountries: PhoneCountryOption[];
  content: ReportEventPageContent;
  locale: string;
  suggestedCountries: PhoneCountryOption[];
  variant: ReportEventVariant;
}) => {
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [isSent, setIsSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [formHeight, setFormHeight] = useState<number>();
  const isRsvp = variant === "rsvp";
  const { fields } = content.form;
  const text = isRsvp ? content.rsvp : content.interest;

  const handleSuccess = () => setIsSent(true);
  const rsvpMutation = useEventRsvpMutation(handleSuccess);
  const interestMutation = useEventInterestMutation(handleSuccess);
  const mutation = isRsvp ? rsvpMutation : interestMutation;

  const closed = isRsvp ? null : content.interest.closed;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const result = getEventFormSchema(isRsvp).safeParse(
      Object.fromEntries(new FormData(form)),
    );

    if (!result.success) {
      const fieldErrors: EventFormErrors = {};

      result.error.issues.forEach((issue) => {
        fieldErrors[String(issue.path[0])] = true;
      });

      setErrors(fieldErrors);
      (
        form.elements.namedItem(
          String(result.error.issues[0].path[0]),
        ) as HTMLElement | null
      )?.focus();

      return;
    }

    const { data } = result;
    const payload = {
      ...getReportTracking(locale),
      consent: true as const,
      email: data.email,
      name: data.name,
      phone_code: data.phone_code,
      phone_number: data.phone_number,
      updates: data.updates === "on",
      website: data.website,
    };

    setErrors({});
    setSentEmail(data.email);
    setFormHeight(form.offsetHeight);

    if (isRsvp) {
      rsvpMutation.mutate({ ...payload, institution: data.institution ?? "" });
    } else {
      interestMutation.mutate(payload);
    }
  };

  const handleInput = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;

    setErrors((currentErrors) =>
      currentErrors[name] ? { ...currentErrors, [name]: false } : currentErrors,
    );
  };

  if (closed) {
    return (
      <DefaultCard className={reportCardClassName}>
        <div aria-live="polite" role="status">
          <ReportStatusMessage
            icon={<LockSimpleIcon className="size-[34px]" />}
            title={closed.title}
          >
            {closed.text}
          </ReportStatusMessage>
        </div>
      </DefaultCard>
    );
  }

  return (
    <DefaultCard className={reportCardClassName}>
      {!isSent && (
        <form
          className="relative"
          noValidate
          onInput={handleInput}
          onSubmit={handleSubmit}
        >
          <h2 className="text-report-ink text-2xl leading-tight tracking-[-.01em]">
            <span className="font-light">{text.formTitleLight}</span>{" "}
            <span className="text-report-green font-bold">
              {text.formTitleBold}
            </span>
          </h2>
          <p className="text-report-muted mt-2 text-sm leading-[1.6]">
            {text.formSubtitle}
          </p>

          <ReportFormField
            hasError={errors.name}
            htmlFor="f-name"
            label={fields.name.label}
          >
            <input
              autoComplete="name"
              className={reportInputClassName}
              id="f-name"
              name="name"
              placeholder={fields.name.placeholder}
              type="text"
            />
          </ReportFormField>
          <ReportFormField
            hasError={errors.email}
            htmlFor="f-email"
            label={fields.email.label}
          >
            <input
              autoComplete="email"
              className={reportInputClassName}
              id="f-email"
              name="email"
              placeholder={fields.email.placeholder}
              type="email"
            />
          </ReportFormField>
          {isRsvp && (
            <ReportFormField
              hasError={errors.institution}
              htmlFor="f-org"
              label={fields.institution.label}
            >
              <input
                autoComplete="organization"
                className={reportInputClassName}
                id="f-org"
                name="institution"
                placeholder={fields.institution.placeholder}
                type="text"
              />
            </ReportFormField>
          )}
          <ReportPhoneField
            allCountries={allCountries}
            allLabel={fields.phone.all}
            codeLabel={fields.phone.codeLabel}
            hasError={errors.phone_number}
            label={fields.phone.label}
            optionalLabel={fields.phone.optional}
            placeholder={fields.phone.placeholder}
            suggestedCountries={suggestedCountries}
            suggestedLabel={fields.phone.suggested}
          />

          <ReportFormCheckbox hasError={errors.consent} name="consent">
            {text.consentBefore}
            <Link
              className="text-report-blue underline"
              href="/privacy"
              rel="noopener"
              target="_blank"
            >
              {content.form.consentLinkLabel}
            </Link>
            {text.consentAfter}
          </ReportFormCheckbox>
          <ReportFormCheckbox name="updates">
            {content.form.updates}
          </ReportFormCheckbox>

          <ReportHoneypot />

          <Button
            className={reportButtonClassName}
            loading={mutation.isPending}
            type="submit"
          >
            {text.submit}
            <ArrowRightIcon className="size-4" />
          </Button>
          {mutation.isError && (
            <p
              className="text-report-error mt-3.5 text-center text-[13px]"
              role="alert"
            >
              {content.form.error}
            </p>
          )}
          <p className="text-report-muted mt-3.5 text-center text-xs leading-[1.6]">
            {text.note}
          </p>
        </form>
      )}

      <div aria-live="polite" role="status">
        {isSent && (
          <ReportStatusMessage
            className="flex flex-col items-center justify-center"
            icon={<CheckIcon className="size-8" />}
            style={{ minHeight: formHeight }}
            title={text.success.title}
          >
            {text.success.before}
            <b className="font-bold">{sentEmail}</b>
            {text.success.after}
          </ReportStatusMessage>
        )}
      </div>
    </DefaultCard>
  );
};
