"use client";

import { useState } from "react";
import {
  ChevronDown,
  Download,
  Loader2,
  Pill,
  FlaskConical,
  FileText,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Brain,
  X,
} from "lucide-react";

import {
  downloadPrescription,
  summarizePrescription,
} from "@/app/actions/prescriptions";

const formatPrescriptionDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  const day = parsedDate.getDate();
  const suffix =
    day >= 11 && day <= 13 ? "th" : ["th", "st", "nd", "rd"][day % 10] || "th";

  return `${day}${suffix} ${parsedDate.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  })}`;
};

const getMedicineName = (medicine) => medicine?.drug || "Unnamed medicine";

const getText = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
};

const CountBadge = ({ count, color = "emerald" }) => {
  if (!count) return null;

  const colors = {
    emerald: "bg-emerald-50 text-emerald-700",
    blue: "bg-blue-50 text-blue-700",
  };

  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${colors[color]}`}
    >
      +{count}
    </span>
  );
};

const ItemSummary = ({ items = [], emptyText, color = "emerald" }) => {
  const visibleItems = items.slice(0, 2);

  return (
    <div className="flex min-w-0 items-center gap-2">
      <p className="truncate text-sm text-gray-600" title={items.join(", ")}>
        {visibleItems.join(", ") || emptyText}
      </p>

      {items.length > 2 && (
        <CountBadge count={items.length - 2} color={color} />
      )}
    </div>
  );
};

const SectionHeading = ({ icon: Icon, children, count }) => (
  <div className="mb-3 flex items-center gap-2">
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
      <Icon size={16} />
    </div>

    <h4 className="text-sm font-semibold text-gray-900">{children}</h4>

    {count !== undefined && (
      <span className="text-xs text-gray-400">({count})</span>
    )}
  </div>
);

const MedicineDetails = ({ medicines = [] }) => (
  <section>
    <SectionHeading icon={Pill} count={medicines.length}>
      Prescribed Medicines
    </SectionHeading>

    <div className="grid gap-3 sm:grid-cols-2">
      {medicines.map((medicine, index) => (
        <article
          key={medicine._id || index}
          className="rounded-xl border border-gray-100 bg-white p-3 transition hover:border-emerald-100"
        >
          <h5 className="mb-3 text-sm font-semibold text-gray-900">
            {getMedicineName(medicine)}
          </h5>

          <div className="grid grid-cols-2 gap-x-3 gap-y-3">
            {[
              ["Dosage", medicine.dose],
              ["Frequency", medicine.frequency],
              ["Duration", medicine.day],
              ["Instructions", medicine.remarks],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0">
                <p className="text-xs text-gray-400">{label}</p>

                <p className="mt-1 break-words text-sm font-medium text-gray-700">
                  {getText(value)}
                </p>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

const PrescriptionDetails = ({ medicines, tests, notes }) => {
  const hasDetails =
    medicines.length > 0 || tests.length > 0 || notes.length > 0;

  if (!hasDetails) {
    return (
      <p className="py-3 text-center text-sm text-gray-400">
        Nothing recorded for this prescription.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {medicines.length > 0 && <MedicineDetails medicines={medicines} />}

      {tests.length > 0 && (
        <section>
          <SectionHeading icon={FlaskConical} count={tests.length}>
            Recommended Tests
          </SectionHeading>

          <div className="flex flex-wrap gap-2">
            {tests.map((test, index) => (
              <span
                key={`${test}-${index}`}
                className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
              >
                {test}
              </span>
            ))}
          </div>
        </section>
      )}

      {notes.length > 0 && (
        <section>
          <SectionHeading icon={FileText}>Doctor's Notes</SectionHeading>

          <div className="rounded-xl border border-gray-100 bg-white p-4">
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {notes.join("\n")}
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

// -----------------------------------------------------------------------------
// AI Clinical Summary
// -----------------------------------------------------------------------------

const SummarySection = ({ title, children }) => (
  <section>
    <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
      {title}
    </h5>
    {children}
  </section>
);

const SummaryList = ({ items = [], color = "emerald" }) => {
  if (!items.length) {
    return <p className="text-sm text-gray-400">Not documented.</p>;
  }

  const colors = {
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-800",
    blue: "border-blue-100 bg-blue-50 text-blue-800",
    amber: "border-amber-100 bg-amber-50 text-amber-800",
  };

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${colors[color]}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

const ClinicalSummary = ({ summary, loading, error }) => {
  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 py-4 text-sm text-violet-700"
      >
        <Loader2 size={16} className="animate-spin" />
        Generating summary…
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4"
      >
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />

        <div>
          <p className="text-sm font-semibold text-red-800">
            Unable to generate summary
          </p>
          <p className="mt-1 text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!summary) return null;

  const medications = summary.medications || [];
  const diagnoses = summary.documentedDiagnoses || [];
  const investigations = summary.investigations || [];
  const missingInformation = summary.missingInformation || [];

  return (
    <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white">
      {/* Summary header */}
      <div className="flex items-center gap-3 border-b border-violet-100 bg-violet-50/70 px-4 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
          <Brain size={19} />
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-900">
            AI Clinical Summary
          </h4>
          <p className="text-xs text-gray-500">
            AI-generated overview of this prescription
          </p>
        </div>

        <div className="ml-auto flex items-center gap-1 text-xs font-medium text-emerald-700">
          <CheckCircle2 size={14} />
          Generated
        </div>
      </div>

      <div className="space-y-5 p-4">
        <SummarySection title="Diagnosis Summary">
          <p className="text-sm leading-relaxed text-gray-700">
            {getText(summary.diagnosisSummary)}
          </p>
        </SummarySection>

        <SummarySection title="Documented Diagnoses">
          <SummaryList items={diagnoses} />
        </SummarySection>

        <SummarySection title="Clinical Overview">
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
            {getText(summary.clinicalOverview)}
          </p>
        </SummarySection>

        <SummarySection title="Medications">
          {medications.length > 0 ? (
            <div className="space-y-3">
              {medications.map((medicine, index) => (
                <div
                  key={`${medicine.name}-${index}`}
                  className="rounded-xl border border-gray-100 bg-gray-50/70 p-3"
                >
                  <h6 className="text-sm font-semibold text-gray-900">
                    {getText(medicine.name)}
                  </h6>

                  <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      ["Dosage", medicine.dosage],
                      ["Frequency", medicine.frequency],
                      ["Duration", medicine.duration],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <p className="text-xs text-gray-400">{label}</p>
                        <p className="mt-1 break-words text-xs font-medium text-gray-700">
                          {getText(value)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {medicine.instructions && (
                    <p className="mt-2 text-xs leading-relaxed text-gray-600">
                      <span className="font-semibold">Instructions: </span>
                      {medicine.instructions}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">No medications documented.</p>
          )}
        </SummarySection>

        <SummarySection title="Investigations">
          <SummaryList items={investigations} color="blue" />
        </SummarySection>

        <SummarySection title="Follow-up">
          <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
            {getText(summary.followUp)}
          </p>
        </SummarySection>

        <SummarySection title="Missing Information">
          {missingInformation.length > 0 ? (
            <SummaryList items={missingInformation} color="amber" />
          ) : (
            <p className="text-sm text-gray-500">
              No missing information was identified in the available record.
            </p>
          )}
        </SummarySection>

        {/* Disclaimer */}
        <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3">
          <div className="flex items-start gap-2">
            <AlertCircle size={16} className="mt-0.5 shrink-0 text-amber-600" />

            <p className="text-xs leading-relaxed text-amber-800">
              {summary.disclaimer ||
                "This AI-generated summary is for informational purposes only. It does not replace professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PrescriptionRow = ({
  prescription,
  index,
  isOpen,
  onToggle,
  onDownload,
  downloading,
  downloadBusy,
  failed,
  onSummarize,
  summarizing,
  summarizeBusy,
  summary,
  summaryVisible,
  summaryError,
  onToggleSummary,
}) => {
  const medicines = prescription.medicines ?? [];
  const tests = prescription.tests ?? [];
  const notes = (prescription.description ?? []).filter(Boolean);

  const medicineNames = medicines.map(getMedicineName);
  const date = formatPrescriptionDate(prescription.createdAt);

  const label = prescription.createdAt
    ? `prescription dated ${date}`
    : `prescription ${index + 1}`;

  return (
    <li className="group">
      <div
        className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-4 transition-colors sm:px-4 md:grid-cols-[9rem_minmax(0,1.5fr)_minmax(0,1fr)_auto] ${
          isOpen ? "bg-emerald-50/50" : "hover:bg-gray-50"
        }`}
      >
        {/* Date */}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900">{date}</p>

          <p className="mt-1 text-xs text-gray-400">
            Prescription #{index + 1}
          </p>
        </div>

        {/* Medicines */}
        <div className="hidden min-w-0 md:block">
          <ItemSummary items={medicineNames} emptyText="No medicines" />
        </div>

        {/* Tests */}
        <div className="hidden min-w-0 md:block">
          <ItemSummary items={tests} emptyText="No tests" color="blue" />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          {/* AI Summary: a cached summary can be toggled at any time */}
          <button
            type="button"
            title="AI clinical summary"
            aria-label={`AI summary for ${label}`}
            disabled={!prescription._id || (!summary && summarizeBusy)}
            onClick={() =>
              summary
                ? onToggleSummary(prescription._id)
                : onSummarize(prescription._id)
            }
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition disabled:cursor-not-allowed disabled:opacity-50 ${
              summaryVisible
                ? "border-violet-200 bg-violet-100 text-violet-700"
                : "border-violet-100 bg-white text-violet-600 hover:border-violet-200 hover:bg-violet-50"
            }`}
          >
            {summarizing ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Sparkles size={16} />
            )}
          </button>

          {/* Download */}
          <button
            type="button"
            title="Download prescription"
            aria-label={`Download ${label}`}
            disabled={!prescription._id || downloadBusy}
            onClick={() => onDownload(prescription._id)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-600 transition hover:border-emerald-200 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {downloading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Download size={16} />
            )}
          </button>

          {/* Expand */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Hide" : "Show"} details of ${label}`}
            onClick={onToggle}
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
              isOpen
                ? "bg-emerald-100 text-emerald-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            }`}
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile summary */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="col-span-2 min-w-0 space-y-2 text-left md:hidden"
        >
          <ItemSummary items={medicineNames} emptyText="No medicines" />

          <ItemSummary items={tests} emptyText="No tests" color="blue" />
        </button>

        {failed && (
          <p
            role="alert"
            className="col-span-2 text-xs font-medium text-red-600 md:col-span-4"
          >
            Download failed. Please try again.
          </p>
        )}
      </div>

      {/* AI summary panel */}
      {summaryVisible && (
        <div className="border-t border-violet-100 bg-violet-50/20 px-3 py-4 sm:px-5">
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              aria-label={`Close AI summary for ${label}`}
              onClick={() => onToggleSummary(prescription._id)}
              className="flex items-center gap-1 rounded-lg border border-violet-100 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-violet-50 hover:text-violet-700"
            >
              <X size={14} />
              Close
            </button>
          </div>

          <ClinicalSummary
            summary={summary}
            loading={summarizing}
            error={summaryError}
          />
        </div>
      )}

      {/* Expanded prescription details */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-gray-50/70 px-3 py-5 sm:px-5">
          <PrescriptionDetails
            medicines={medicines}
            tests={tests}
            notes={notes}
          />
        </div>
      )}
    </li>
  );
};

const PrescriptionHistory = ({ prescriptions = [] }) => {
  const [openRow, setOpenRow] = useState(null);

  // Download states
  const [downloadingId, setDownloadingId] = useState(null);
  const [failedId, setFailedId] = useState(null);

  // AI summary states
  const [summarizingId, setSummarizingId] = useState(null);
  const [summaries, setSummaries] = useState({});
  const [visibleSummaryId, setVisibleSummaryId] = useState(null);
  const [summaryErrors, setSummaryErrors] = useState({});

  const handleDownload = async (id) => {
    if (!id || downloadingId !== null) return;

    setDownloadingId(id);
    setFailedId(null);

    try {
      const { data, error } = await downloadPrescription(id);

      if (error || !data) {
        throw new Error(error || "PDF data unavailable");
      }

      const blob = new Blob([data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `Prescription_${id}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Prescription download error:", error);
      setFailedId(id);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSummarize = async (id) => {
    if (!id || summarizingId !== null) return;

    setSummarizingId(id);
    setVisibleSummaryId(id);
    setSummaryErrors((previous) => ({ ...previous, [id]: null }));

    try {
      // The server action returns { data } or { error }
      const { data, error } = await summarizePrescription(id);

      if (error || !data?.summary) {
        throw new Error(
          error || data?.message || "Unable to generate summary.",
        );
      }

      setSummaries((previous) => ({
        ...previous,
        [id]: { ...data.summary, disclaimer: data.disclaimer },
      }));
    } catch (error) {
      console.error("AI prescription summary error:", error);

      setSummaryErrors((previous) => ({
        ...previous,
        [id]: error.message || "Something went wrong. Please try again.",
      }));
    } finally {
      setSummarizingId(null);
    }
  };

  const toggleSummary = (id) => {
    setVisibleSummaryId((previous) => (previous === id ? null : id));
  };

  if (!prescriptions.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 px-5 py-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <FileText size={22} />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-900">
          No prescriptions yet
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Your prescription history will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-gray-100 bg-gray-50/70 px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Prescription History
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              View, download, and summarize your previous prescriptions.
            </p>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {prescriptions.length}{" "}
            {prescriptions.length === 1 ? "Record" : "Records"}
          </span>
        </div>
      </div>

      {/* Column headings */}
      <div className="hidden grid-cols-[9rem_minmax(0,1.5fr)_minmax(0,1fr)_auto] items-center gap-3 border-b border-gray-100 bg-white px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 md:grid">
        <span>Date</span>
        <span>Medicines</span>
        <span>Tests</span>
        <span className="text-center">Actions</span>
      </div>

      {/* Prescription list */}
      <ul className="divide-y divide-gray-100">
        {prescriptions.map((prescription, index) => {
          const id = prescription._id;
          const key = id || index;

          return (
            <PrescriptionRow
              key={key}
              prescription={prescription}
              index={index}
              isOpen={openRow === key}
              onToggle={() =>
                setOpenRow((previous) => (previous === key ? null : key))
              }
              onDownload={handleDownload}
              downloading={downloadingId === id}
              downloadBusy={downloadingId !== null}
              failed={failedId === id}
              onSummarize={handleSummarize}
              summarizing={summarizingId === id}
              summarizeBusy={summarizingId !== null}
              summary={summaries[id]}
              summaryVisible={visibleSummaryId === id}
              summaryError={summaryErrors[id]}
              onToggleSummary={toggleSummary}
            />
          );
        })}
      </ul>
    </div>
  );
};

export default PrescriptionHistory;
