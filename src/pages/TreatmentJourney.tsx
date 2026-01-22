import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, HeartPulse, Calendar } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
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
interface DayRecord {
  day: number;
  therapy: string;
  medicines: string[];
  vitals: {
    bp: string;
    sugar: number;
    pulse: number;
  };
  complaints: string;
  improvement: "Improving" | "Stable" | "Critical";
}

/* =======================
   MOCK DATA
======================= */
const patients = ["Rajesh Kumar", "Priya Sharma"];

const journeyData: Record<string, DayRecord[]> = {
  "Rajesh Kumar": [
    {
      day: 1,
      therapy: "Abhyanga",
      medicines: ["Triphala Churna"],
      vitals: { bp: "150/95", sugar: 180, pulse: 92 },
      complaints: "Body pain, constipation",
      improvement: "Critical",
    },
    {
      day: 2,
      therapy: "Swedana",
      medicines: ["Triphala Churna", "Dashamoola Kashaya"],
      vitals: { bp: "140/90", sugar: 160, pulse: 88 },
      complaints: "Pain reduced slightly",
      improvement: "Stable",
    },
    {
      day: 3,
      therapy: "Basti",
      medicines: ["Dashamoola Kashaya"],
      vitals: { bp: "130/85", sugar: 140, pulse: 80 },
      complaints: "Significant relief",
      improvement: "Improving",
    },
  ],

  "Priya Sharma": [
    {
      day: 1,
      therapy: "Nasya",
      medicines: ["Anu Taila"],
      vitals: { bp: "120/80", sugar: 110, pulse: 78 },
      complaints: "Headache, sinus congestion",
      improvement: "Stable",
    },
    {
      day: 2,
      therapy: "Shirodhara",
      medicines: ["Brahmi Vati"],
      vitals: { bp: "118/78", sugar: 105, pulse: 74 },
      complaints: "Headache reduced",
      improvement: "Improving",
    },
  ],
};

/* =======================
   COMPONENT
======================= */
export default function TreatmentJourney() {
  const [selectedPatient, setSelectedPatient] = useState<string>("");

  const records = selectedPatient ? journeyData[selectedPatient] : [];

  const getStatusColor = (status: string) => {
    if (status === "Critical") return "text-red-600";
    if (status === "Improving") return "text-green-600";
    return "text-yellow-600";
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-semibold">Treatment Journey</h1>
          <p className="text-muted-foreground">
            Day-wise clinical progress of the patient
          </p>
        </motion.div>

        {/* Patient Select */}
        <Select value={selectedPatient} onValueChange={setSelectedPatient}>
          <SelectTrigger className="max-w-sm">
            <SelectValue placeholder="Select Patient" />
          </SelectTrigger>
          <SelectContent>
            {patients.map((p) => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Timeline */}
        {records && (
          <div className="space-y-4">
            {records.map((record) => (
              <motion.div
                key={record.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card p-6 rounded-xl border"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Day {record.day} – {record.therapy}
                  </h3>
                  <span className={`font-medium ${getStatusColor(record.improvement)}`}>
                    {record.improvement}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-2">
                  Complaints: {record.complaints}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-4 h-4 text-primary" />
                    BP: {record.vitals.bp}
                  </div>
                  <div>Sugar: {record.vitals.sugar} mg/dL</div>
                  <div>Pulse: {record.vitals.pulse} bpm</div>
                </div>

                <div className="mt-3">
                  <p className="text-sm font-medium">Medicines:</p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {record.medicines.map((med) => (
                      <li key={med}>{med}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
