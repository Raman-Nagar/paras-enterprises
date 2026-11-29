"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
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
import { enquiryFormSchema, PROJECT_TYPES, type EnquiryFormValues } from "@/lib/validations";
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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      materialCategory: defaultCategory,
      projectType: "",
      requiredQuantity: "",
      message: ""
    }
  });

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
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#F7F6F2] text-[#E87532]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#20252B]">
              {whatsappRedirectUrl
                ? "WhatsApp Enquiry Ready"
                : "Enquiry Summary Prepared (Preview Mode)"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C636B]">
              {whatsappRedirectUrl
                ? "Your quotation summary has been formatted and opened in WhatsApp. You can also copy the message or open it again below."
                : "No live WhatsApp number or backend endpoint is configured in this preview, so your data has NOT been transmitted. Once NEXT_PUBLIC_WHATSAPP_NUMBER is configured with the owner's verified number, submitting this form hands off directly to WhatsApp."}
            </p>
          </div>
        </div>

        <div className="border border-[#E5E3DE] bg-[#F7F6F2] p-4">
          <p className="mb-2 text-[10px] font-bold tracking-[0.16em] text-[#8C9298] uppercase">
            Formatted Enquiry Message
          </p>
          <pre className="max-h-60 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#20252B]">
            {preparedSummary}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {whatsappRedirectUrl && (
            <a
              href={whatsappRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 bg-[#E87532] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#D46221]"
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
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Enquiry Text</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setPreparedSummary(null);
              reset();
            }}
            className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-[0.08em] text-[#E87532] uppercase hover:underline"
          >
            <span>Prepare Another Enquiry</span>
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
            {quoteItems.length} {quoteItems.length === 1 ? "category" : "categories"} attached from your Quote List:
          </strong>{" "}
          {quoteItems.map((i) => i.categoryTitle).join(", ")}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Full Name <span className="text-[#E87532]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-fullName"
            type="text"
            autoComplete="name"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            placeholder="Enter your full name"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#8C9298] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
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
            Phone Number <span className="text-[#E87532]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            placeholder="e.g. 98765 43210"
            className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#8C9298] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-materialCategory"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Material Category <span className="text-[#E87532]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="enquiry-materialCategory"
              aria-invalid={errors.materialCategory ? "true" : "false"}
              aria-describedby={errors.materialCategory ? "err-materialCategory" : undefined}
              className="min-h-12 w-full appearance-none border border-[#E5E3DE] bg-[#F7F6F2]/60 py-2.5 pr-10 pl-3.5 text-base text-[#20252B] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
              {...register("materialCategory")}
            >
              <option value="">Select a material category</option>
              {materialCategories.map((cat) => (
                <option key={cat.slug} value={cat.title}>
                  {cat.title}
                </option>
              ))}
              <option value="Multiple Categories / Full Project">
                Multiple Categories / Full Project
              </option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#8C9298]"
              aria-hidden="true"
            />
          </div>
          {errors.materialCategory && (
            <p id="err-materialCategory" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.materialCategory.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-projectType"
            className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
          >
            Project Type <span className="text-[#E87532]" aria-hidden="true">*</span>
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
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#8C9298]"
              aria-hidden="true"
            />
          </div>
          {errors.projectType && (
            <p id="err-projectType" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.projectType.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-quantity"
          className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
        >
          Required Quantity{" "}
          <span className="font-normal text-[#5C636B]">(Optional)</span>
        </label>
        <input
          id="enquiry-quantity"
          type="text"
          aria-invalid={errors.requiredQuantity ? "true" : "false"}
          aria-describedby={errors.requiredQuantity ? "err-quantity" : undefined}
          placeholder="e.g. 150 cement bags, 4 tons TMT steel, or 1,800 sq. ft. tiles"
          className="min-h-12 w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-2.5 text-base text-[#20252B] placeholder:text-[#8C9298] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
          {...register("requiredQuantity")}
        />
        {errors.requiredQuantity && (
          <p id="err-quantity" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.requiredQuantity.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#20252B]"
        >
          Message & Project Details{" "}
          <span className="text-[#E87532]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "err-message" : undefined}
          placeholder="Share site area in Indore, construction stage, preferred timeline, or specific material requirements..."
          className="w-full border border-[#E5E3DE] bg-[#F7F6F2]/60 px-3.5 py-3 text-base text-[#20252B] placeholder:text-[#8C9298] focus:border-[#E87532] focus:bg-white focus:outline-none sm:text-sm"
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
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87532]" aria-hidden="true" />
          <span>
            <strong className="text-[#20252B]">Preview Fallback:</strong> Submitting generates a validated, ready-to-send enquiry summary. Once the client&apos;s verified WhatsApp number is configured, submissions hand off directly to WhatsApp.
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
          Your details are used strictly to prepare this material enquiry.
        </span>
      </p>
    </form>
  );
}
