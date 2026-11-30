"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Info,
  MessageCircle,
  ShieldCheck
} from "lucide-react";
import { materialCategories } from "@/data/categories";
import {
  enquiryFormSchema,
  PROJECT_TYPES,
  type EnquiryFormValues
} from "@/lib/validations";
import {
  buildWhatsAppUrl,
  formatEnquiryMessage,
  isWhatsAppConfigured
} from "@/lib/whatsapp";
import { useQuoteBuilder } from "@/components/products/QuoteBuilderContext";

interface EnquiryFormProps {
  defaultCategory?: string;
}

export function EnquiryForm({ defaultCategory = "" }: EnquiryFormProps) {
  const { items: quoteItems } = useQuoteBuilder();
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [whatsappRedirectUrl, setWhatsappRedirectUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappEnabled = isWhatsAppConfigured();

  const initialCategories = (() => {
    const set = new Set<string>();
    if (defaultCategory) set.add(defaultCategory);
    quoteItems.forEach((item) => set.add(item.categoryTitle));
    return Array.from(set);
  })();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      productCategories: initialCategories,
      requiredQuantity: "",
      projectType: "",
      projectLocation: "",
      message: ""
    }
  });

  const selectedCategories = useWatch({
    control,
    name: "productCategories"
  });

  const toggleCategory = (title: string) => {
    const current = selectedCategories || [];
    const exists = current.includes(title);
    const updated = exists
      ? current.filter((item) => item !== title)
      : [...current, title];
    setValue("productCategories", updated, {
      shouldValidate: true,
      shouldDirty: true
    });
  };

  const onSubmit = (values: EnquiryFormValues) => {
    const formatted = formatEnquiryMessage(values, quoteItems);
    setPreparedSummary(formatted);

    if (whatsappEnabled) {
      const url = buildWhatsAppUrl(formatted);
      setWhatsappRedirectUrl(url);
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } else {
      setWhatsappRedirectUrl(null);
    }
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  if (preparedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-5 border border-[#E5E3DE] bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F6F2] text-[#B84D12]">
            {whatsappRedirectUrl ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Info className="h-6 w-6" aria-hidden="true" />
            )}
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#20252B]">
              {whatsappRedirectUrl
                ? "WhatsApp Quotation Ready"
                : "Preview Mode — Quotation Summary Prepared"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C636B]">
              {whatsappRedirectUrl
                ? "Your enquiry summary has been formatted and opened in WhatsApp. You can copy the text or open WhatsApp again below."
                : "Your enquiry has NOT been transmitted because this website is in preview mode without a verified WhatsApp number or backend endpoint. Copy the formatted summary below to save or share your requirements."}
            </p>
          </div>
        </div>

        <div className="border border-[#E5E3DE] bg-[#F7F6F2] p-4">
          <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#5C636B] uppercase">
            Formatted Quotation Summary
          </p>
          <pre className="max-h-64 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#20252B]">
            {preparedSummary}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {whatsappRedirectUrl && (
            <a
              href={whatsappRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-[#E87532] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Open in WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center gap-2 border border-[#E5E3DE] bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#20252B] uppercase transition-colors hover:border-[#171B20]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Enquiry Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setPreparedSummary(null);
              reset({
                fullName: "",
                phone: "",
                email: "",
                productCategories: initialCategories,
                requiredQuantity: "",
                projectType: "",
                projectLocation: "",
                message: ""
              });
            }}
            className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-[0.08em] text-[#B84D12] uppercase hover:underline"
          >
            <span>Edit or New Summary</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="enquiry-form-heading"
      className="space-y-5 border border-[#E5E3DE] bg-white p-6 shadow-[0_18px_48px_rgba(23,27,32,0.05)] sm:p-8"
    >
      <div className="border-b border-[#E5E3DE] pb-5">
        <span className="text-[10px] font-bold tracking-[0.18em] text-[#B84D12] uppercase">
          Quotation Request
        </span>
        <h3
          id="enquiry-form-heading"
          className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#20252B]"
        >
          Share Your Material Requirement
        </h3>
      </div>

      {quoteItems.length > 0 && (
        <div className="border border-[#E87532]/30 bg-[#E87532]/5 p-3.5 text-xs text-[#20252B]">
          <strong className="font-semibold">
            {quoteItems.length}{" "}
            {quoteItems.length === 1 ? "category" : "categories"} attached from
            your Quote List:
          </strong>{" "}
          {quoteItems.map((i) => i.categoryTitle).join(", ")}
        </div>
      )}

      {/* Full Name & Phone Number */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Full Name <span className="text-[#B84D12]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            autoComplete="name"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            placeholder="Enter your full name"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="err-fullName" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Phone Number <span className="text-[#B84D12]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            placeholder="e.g. 98765 43210"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Email (Optional) & Project Location */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Email <span className="font-normal text-[#5C636B]">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "err-email" : undefined}
            placeholder="name@example.com"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("email")}
          />
          {errors.email && (
            <p id="err-email" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Project Location <span className="text-[#B84D12]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-location"
            type="text"
            autoComplete="address-level2"
            aria-invalid={errors.projectLocation ? "true" : "false"}
            aria-describedby={errors.projectLocation ? "err-location" : undefined}
            placeholder="e.g. Vijay Nagar, Indore"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("projectLocation")}
          />
          {errors.projectLocation && (
            <p id="err-location" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.projectLocation.message}
            </p>
          )}
        </div>
      </div>

      {/* Product Categories Multi-Select Fieldset */}
      <fieldset
        aria-invalid={errors.productCategories ? "true" : "false"}
        aria-describedby={errors.productCategories ? "err-categories" : undefined}
      >
        <legend className="mb-2 block text-xs font-bold tracking-[0.04em] text-[#20252B]">
          Product Categories{" "}
          <span className="text-[#B84D12]" aria-hidden="true">*</span>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {materialCategories.map((cat) => {
            const checked = selectedCategories?.includes(cat.title) ?? false;
            return (
              <label
                key={cat.slug}
                htmlFor={`cat-check-${cat.slug}`}
                className={`flex min-h-11 cursor-pointer items-center gap-2.5 border px-3 py-2 text-xs font-medium transition-colors ${
                  checked
                    ? "border-[#171B20] bg-[#171B20] text-white"
                    : "border-[#E5E3DE] bg-[#F7F6F2]/60 text-[#20252B] hover:border-[#171B20]/40"
                }`}
              >
                <input
                  id={`cat-check-${cat.slug}`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCategory(cat.title)}
                  className="h-4 w-4 accent-[#E87532]"
                />
                <span>{cat.title}</span>
              </label>
            );
          })}
        </div>
        {errors.productCategories && (
          <p id="err-categories" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.productCategories.message}
          </p>
        )}
      </fieldset>

      {/* Project Type & Quantity / Requirement */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-projectType"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Project Type <span className="text-[#B84D12]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="enquiry-projectType"
              aria-invalid={errors.projectType ? "true" : "false"}
              aria-describedby={errors.projectType ? "err-projectType" : undefined}
              className="min-h-12 w-full appearance-none border border-[#E5E3DE] bg-[#F7F6F2]/60 py-2.5 pr-10 pl-3.5 text-base text-[#20252B] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
              {...register("projectType")}
            >
              <option value="">Select project type</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#5C636B]"
              aria-hidden="true"
            />
          </div>
          {errors.projectType && (
            <p id="err-projectType" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.projectType.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-quantity"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Quantity / Requirement{" "}
            <span className="font-normal text-[#5C636B]">(Optional)</span>
          </label>
          <input
            id="enquiry-quantity"
            type="text"
            aria-invalid={errors.requiredQuantity ? "true" : "false"}
            aria-describedby={errors.requiredQuantity ? "err-quantity" : undefined}
            placeholder="e.g. 150 bags cement, 4 tons steel"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("requiredQuantity")}
          />
          {errors.requiredQuantity && (
            <p id="err-quantity" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.requiredQuantity.message}
            </p>
          )}
        </div>
      </div>

      {/* Additional Message */}
      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
        >
          Additional Message{" "}
          <span className="text-[#B84D12]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "err-message" : undefined}
          placeholder="Share construction stage, preferred grades, timeline, or specific material requirements..."
          className="w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-3 text-base text-[#20252B] placeholder:text-[#5C636B]/70 focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
          {...register("message")}
        />
        {errors.message && (
          <p id="err-message" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      {!whatsappEnabled && (
        <div className="flex items-start gap-2.5 border border-[#E5E3DE] bg-[#F7F6F2] p-3.5 text-xs leading-relaxed text-[#5C636B]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B84D12]" aria-hidden="true" />
          <span>
            <strong className="text-[#20252B]">Preview Mode:</strong> Submitting
            validates your inputs and prepares a formatted quotation summary for
            copying. It does not transmit data or claim your enquiry was sent
            until a verified WhatsApp number is configured.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 w-full items-center justify-between bg-[#E87532] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-[#171B20] uppercase transition-colors hover:bg-[#F08647] disabled:cursor-wait disabled:opacity-60"
      >
        <span>
          {whatsappEnabled
            ? "Send Enquiry via WhatsApp"
            : "Prepare Quotation Summary"}
        </span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="flex items-center gap-2 text-xs text-[#5C636B]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#B84D12]" aria-hidden="true" />
        <span>
          Processed locally in your browser to format this quotation summary.
        </span>
      </p>
    </form>
  );
}
