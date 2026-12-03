"use client";

import ArrowRightIcon from "@/components/Icons/ArrowRightIcon";
import CheckIcon from "@/components/Icons/CheckIcon";
import HourglassMediumIcon from "@/components/Icons/HourglassMediumIcon";
import { ReportFormCheckbox } from "@/components/sections/report-form-checkbox";
import { ReportFormField } from "@/components/sections/report-form-field";
import { ReportHoneypot } from "@/components/sections/report-honeypot";
import { ReportStatusMessage } from "@/components/sections/report-status-message";
import {
  reportButtonClassName,
  reportCardClassName,
  reportInputClassName,
} from "@/components/sections/report-styles";
import { Button } from "@/components/ui/button";
import { DefaultCard } from "@/components/ui/default-card";
import { getReportTracking } from "@/helpers/get-report-tracking";
import { Link } from "@/i18n/navigation";
import { cn } from "@/libs/utils";
import { z } from "@/libs/validation";
import { useReportLeadMutation, useReportRelease } from "@/services/api/report";
import type { ReportPageContent } from "@/services/report";
import { useState, type FormEvent } from "react";

const leadFormSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().min(1).max(254).email(),
  organisation: z.string().trim().max(200),
  profile: z.string().min(1),
  consent: z.literal("on"),
  updates: z.literal("on").optional(),
  website: z.string().max(200),
});

type LeadFormErrors = Partial<Record<string, boolean>>;

const getReportPdfUrl = (locale: string) =>
  `/api/report-download?lang=${locale === "pt-BR" ? "pt" : "en"}`;

const downloadReport = (url: string) => {
  const link = document.createElement("a");

  link.href = url;
  link.download = "";
  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const ReportLeadForm = ({
  content,
  locale,
}: {
  content: ReportPageContent["form"];
  locale: string;
}) => {
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSent, setIsSent] = useState(false);
  const { data: isReleasedResult, isPending: isChecking } = useReportRelease();
  const isReleased = isReleasedResult !== false;
  const reportPdfUrl = getReportPdfUrl(locale);
  const { consent, fields, success } = content;

  const mutation = useReportLeadMutation(() => {
    setIsSent(true);
    downloadReport(reportPdfUrl);
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const result = leadFormSchema.safeParse(
      Object.fromEntries(new FormData(form)),
    );

    if (!result.success) {
      const fieldErrors: LeadFormErrors = {};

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

    setErrors({});
    mutation.mutate({
      ...getReportTracking(locale),
      consent: true,
      email: result.data.email,
      name: result.data.name,
      organisation: result.data.organisation,
      profile: result.data.profile,
      updates: result.data.updates === "on",
      website: result.data.website,
    });
  };

  const handleInput = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;

    setErrors((currentErrors) =>
      currentErrors[name] ? { ...currentErrors, [name]: false } : currentErrors,
    );
  };

  return (
    <DefaultCard className={reportCardClassName} id="get-report">
      {!isSent && isReleased && (
        <form
          className={cn("relative", isChecking && "invisible")}
          noValidate
          onInput={handleInput}
          onSubmit={handleSubmit}
        >
          <h2 className="text-report-ink text-2xl leading-tight tracking-[-.01em]">
            <span className="font-light">{content.titleLight}</span>{" "}
            <span className="text-report-green font-bold">
              {content.titleBold}
            </span>
          </h2>
          <p className="text-report-muted mt-2 text-sm">{content.subtitle}</p>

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
          <ReportFormField
            htmlFor="f-org"
            label={fields.organisation.label}
            optionalLabel={fields.organisation.optional}
          >
            <input
              autoComplete="organization"
              className={reportInputClassName}
              id="f-org"
              name="organisation"
              placeholder={fields.organisation.placeholder}
              type="text"
            />
          </ReportFormField>
          <ReportFormField
            className="after:border-report-green relative after:pointer-events-none after:absolute after:right-[18px] after:bottom-[18px] after:size-2 after:rotate-45 after:border-r-2 after:border-b-2 after:content-['']"
            hasError={errors.profile}
            htmlFor="f-profile"
            label={fields.profile.label}
          >
            <select
              className={`${reportInputClassName} invalid:text-[#9a9d9d]`}
              defaultValue=""
              id="f-profile"
              name="profile"
              required
            >
              <option disabled value="">
                {fields.profile.placeholder}
              </option>
              {fields.profile.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </ReportFormField>

          <ReportFormCheckbox hasError={errors.consent} name="consent">
            {consent.before}
            <Link
              className="text-report-blue underline"
              href="/privacy"
              rel="noopener"
              target="_blank"
            >
              {consent.linkLabel}
            </Link>
            {consent.after}
          </ReportFormCheckbox>
          <ReportFormCheckbox name="updates">
            {content.updates}
          </ReportFormCheckbox>

          <ReportHoneypot />

          <Button
            className={reportButtonClassName}
            loading={mutation.isPending}
            type="submit"
          >
            {content.submit}
            <ArrowRightIcon className="size-4" />
          </Button>
          {mutation.isError && (
            <p
              className="text-report-error mt-3.5 text-center text-[13px]"
              role="alert"
            >
              {content.error}
            </p>
          )}
        </form>
      )}

      <div aria-live="polite" role="status">
        {!isSent && !isReleased && (
          <ReportStatusMessage
            icon={<HourglassMediumIcon className="size-[34px]" />}
            title={content.soon.title}
          >
            {content.soon.text}
          </ReportStatusMessage>
        )}
        {isSent && (
          <ReportStatusMessage
            icon={<CheckIcon className="size-8" />}
            title={success.title}
          >
            {success.before}
            <a
              className="text-report-green font-semibold underline underline-offset-[3px]"
              download
              href={reportPdfUrl}
            >
              {success.linkLabel}
            </a>
            {success.after}
          </ReportStatusMessage>
        )}
      </div>
    </DefaultCard>
  );
};
