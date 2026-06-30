"use client";

// Components
import { DynamicInvoiceTemplate, Subheading } from "@/app/components";
import { useTranslationContext } from "@/contexts/TranslationContext";

// Types
import { InvoiceType } from "@/types";

type LivePreviewProps = {
    data: InvoiceType;
};

export default function LivePreview({ data }: LivePreviewProps) {
    const { _t } = useTranslationContext();

    return (
        <>
            <Subheading> {_t("actions.livePreview")}</Subheading>
            <div className="border dark:border-gray-600 rounded-xl my-1">
                <DynamicInvoiceTemplate {...data} />
            </div>
        </>
    );
}
