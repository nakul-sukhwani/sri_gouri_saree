"use client";

import type { EnquiryRecord, EnquiryStatus } from "@locallift/backend/admin";
import { MessageCircle, Phone, RefreshCw, Trash2 } from "lucide-react";
import { useState } from "react";
import { cardStyle, inputStyle, secondaryBtnClass, softStyle } from "./styles";

interface EnquiriesTabProps {
  enquiries: EnquiryRecord[];
  businessName: string;
  onRefresh: () => void;
  onStatusChange: (id: string, status: EnquiryStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function EnquiriesTab({
  enquiries,
  businessName,
  onRefresh,
  onStatusChange,
  onDelete,
}: EnquiriesTabProps) {
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const visible = filter === "all" ? enquiries : enquiries.filter((e) => e.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "contacted", "closed"] as const).map((tab) => {
            const active = filter === tab;
            const count = tab === "all" ? enquiries.length : enquiries.filter((e) => e.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className="min-h-[44px] rounded-full border px-4 text-xs font-semibold capitalize transition-colors"
                style={
                  active
                    ? { backgroundColor: "var(--color-accent)", borderColor: "var(--color-accent)", color: "#FFFFFF" }
                    : { ...cardStyle, color: "var(--color-primary)" }
                }
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className={secondaryBtnClass}
          style={{ ...cardStyle, color: "var(--color-primary)" }}
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border p-10 text-center" style={cardStyle}>
          <p className="font-heading text-xl font-normal" style={{ color: "var(--color-primary)" }}>
            No customer enquiries yet
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--color-ink-body)" }}>
            Submissions from your Contact page form will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => (
            <EnquiryCard
              key={item.id}
              item={item}
              businessName={businessName}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EnquiryCard({
  item,
  businessName,
  onStatusChange,
  onDelete,
}: {
  item: EnquiryRecord;
  businessName: string;
  onStatusChange: (id: string, status: EnquiryStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const waText = `Hi ${item.name}, thank you for contacting ${businessName}. Regarding your enquiry: "${item.message}"`;
  const waHref = `https://wa.me/91${item.phone}?text=${encodeURIComponent(waText)}`;
  const dateLabel = new Date(item.createdAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <article className="rounded-xl border p-5" style={cardStyle}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-heading text-xl font-normal" style={{ color: "var(--color-primary)" }}>
              {item.name}
            </h3>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
              style={
                item.status === "new"
                  ? { backgroundColor: "var(--color-accent)", color: "#FFFFFF" }
                  : { ...softStyle, color: "var(--color-primary)" }
              }
            >
              {item.status}
            </span>
          </div>
          <p className="mt-1 text-xs" style={{ color: "var(--color-ink-body)" }}>
            +91 {item.phone} · {dateLabel}
          </p>
          <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--color-primary)" }}>
            {item.message}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={`Status for ${item.name}`}
            value={item.status}
            onChange={(e) => void onStatusChange(item.id, e.target.value as EnquiryStatus)}
            className="min-h-[44px] rounded-full border px-3 text-xs font-semibold"
            style={inputStyle}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
          <a
            href={`tel:+91${item.phone}`}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-primary)" }}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-accent)" }}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            aria-label={`Delete enquiry from ${item.name}`}
            onClick={() => void onDelete(item.id)}
            className={secondaryBtnClass}
            style={{ ...cardStyle, color: "var(--color-ink-body)" }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
