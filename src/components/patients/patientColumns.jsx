import { ClipboardList, Mail, Phone } from "lucide-react";

export const getPatientSearchValues = (patient) => [
  patient.name,
  patient.phone,
  patient.mail,
  patient.age,
  patient.sex,
  patient.guardianName,
  patient.address?.city,
];

// Patient tables (All Patients, My Profile) share these columns;
// each page only supplies its own action buttons.
export const patientColumns = (renderActions) => [
  {
    header: "Patient",
    render: (patient) => (
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold uppercase text-emerald-700">
          {patient.name?.charAt(0) || "P"}
        </div>

        <div>
          <p className="font-semibold text-gray-900">
            {patient.name || "Unnamed Patient"}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">
            {patient.address?.city || "Location not added"}
          </p>
        </div>
      </div>
    ),
  },
  {
    header: "Age / Sex",
    render: (patient) => (
      <>
        <p className="text-sm font-semibold text-gray-800">
          {patient.age || "—"} years
        </p>
        <p className="mt-1 text-xs text-gray-500">
          {patient.sex || "Not specified"}
        </p>
      </>
    ),
  },
  {
    header: "Contact",
    render: (patient) => (
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Phone size={13} className="text-gray-400" />
          {patient.phone || "—"}
        </div>

        {patient.mail && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Mail size={13} />
            <span className="max-w-[180px] truncate">{patient.mail}</span>
          </div>
        )}
      </div>
    ),
  },
  {
    header: "Prescriptions",
    render: (patient) => (
      <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
        <ClipboardList size={14} />
        {patient.previousPrescriptions?.length || 0}
      </span>
    ),
  },
  {
    header: "Actions",
    align: "center",
    render: (patient) => (
      <div className="flex items-center justify-center gap-2">
        {renderActions(patient)}
      </div>
    ),
  },
];
