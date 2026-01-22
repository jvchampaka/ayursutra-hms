import { useState } from "react";
import { motion } from "framer-motion";
import { Printer, FileText } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* =======================
   TYPES
======================= */
interface DischargeData {
  patient: string;
  age: number;
  gender: string;
  diagnosis: string;
  admissionDate: string;
  dischargeDate: string;
  therapies: string[];
  medicines: string[];
  outcome: string;
}

/* =======================
   MOCK DATA
======================= */
const dischargeRecords: DischargeData[] = [
  {
    patient: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    diagnosis: "Chronic Constipation & Joint Pain",
    admissionDate: "2025-01-05",
    dischargeDate: "2025-01-12",
    therapies: ["Abhyanga", "Swedana", "Basti"],
    medicines: ["Triphala Churna", "Dashamoola Kashaya"],
    outcome: "Significant improvement, symptoms relieved",
  },
  {
    patient: "Priya Sharma",
    age: 32,
    gender: "Female",
    diagnosis: "Migraine & Sinusitis",
    admissionDate: "2025-01-08",
    dischargeDate: "2025-01-14",
    therapies: ["Nasya", "Shirodhara"],
    medicines: ["Anu Taila", "Brahmi Vati"],
    outcome: "Good recovery, advised follow-up",
  },
];

/* =======================
   COMPONENT
======================= */
export default function DischargeSummary() {
  const [selectedPatient, setSelectedPatient] = useState<string>("");

  const data = dischargeRecords.find(d => d.patient === selectedPatient);

  const handlePrint = () => {
    window.print();
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6 print:bg-white">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center"
        >
          <div>
            <h1 className="text-3xl font-semibold">Discharge Summary</h1>
            <p className="text-muted-foreground">
              Auto-generated patient discharge report
            </p>
          </div>
          {data && (
            <Button onClick={handlePrint} className="print:hidden">
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
          )}
        </motion.div>

        {/* Patient Select */}
        <Select value={selectedPatient} onValueChange={setSelectedPatient}>
          <SelectTrigger className="max-w-sm print:hidden">
            <SelectValue placeholder="Select Patient" />
          </SelectTrigger>
          <SelectContent>
            {dischargeRecords.map((d) => (
              <SelectItem key={d.patient} value={d.patient}>
                {d.patient}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Summary */}
        {data && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-card print:bg-white rounded-xl border p-6 space-y-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Patient Details</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <p><strong>Name:</strong> {data.patient}</p>
              <p><strong>Age:</strong> {data.age}</p>
              <p><strong>Gender:</strong> {data.gender}</p>
              <p><strong>Diagnosis:</strong> {data.diagnosis}</p>
              <p><strong>Admission Date:</strong> {data.admissionDate}</p>
              <p><strong>Discharge Date:</strong> {data.dischargeDate}</p>
            </div>

            <div>
              <h3 className="font-semibold mt-4">Therapies Given</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                {data.therapies.map(t => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mt-4">Medicines Prescribed</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                {data.medicines.map(m => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mt-4">Outcome</h3>
              <p className="text-sm text-muted-foreground">{data.outcome}</p>
            </div>

            <div className="mt-6 text-right text-sm">
              <p>Doctor’s Signature</p>
              <p className="mt-6">______________________</p>
            </div>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
}
