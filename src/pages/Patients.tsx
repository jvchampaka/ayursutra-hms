import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Phone,
  Calendar,
  Activity,
  X,
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Input } from "@/components/ui/input";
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
interface Patient {
  id: number;
  patient_uid: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
  bloodGroup: string;
  occupation: string;
  address: string;
  vitals: {
    bp: string;
    sugar: number;
    pulse: number;
  };
  prakriti: string | null;
  status: "In Treatment" | "Scheduled" | "Completed" | "New";
  avatar: string;
  createdAt: string;
}

/* =======================
   MOCK DATA
======================= */
const mockPatients: Patient[] = [
  {
    id: 1,
    patient_uid: "AYU-PAT-2025-001",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    contact: "+91 98765 43210",
    bloodGroup: "O+",
    occupation: "Business",
    address: "Bangalore, Karnataka",
    vitals: {
      bp: "150/95",
      sugar: 180,
      pulse: 110,
    },
    prakriti: "Vata-Pitta",
    status: "In Treatment",
    avatar: "RK",
    createdAt: "2025-01-05",
  },
  {
    id: 2,
    patient_uid: "AYU-PAT-2025-002",
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    contact: "+91 87654 32109",
    bloodGroup: "A+",
    occupation: "Teacher",
    address: "Mysore, Karnataka",
    vitals: {
      bp: "120/80",
      sugar: 95,
      pulse: 72,
    },
    prakriti: "Pitta-Kapha",
    status: "Scheduled",
    avatar: "PS",
    createdAt: "2025-01-08",
  },
];

/* =======================
   STATUS COLORS
======================= */
const statusColors = {
  "In Treatment": "bg-primary/20 text-primary border-primary/30",
  Scheduled: "bg-highlight/20 text-highlight border-highlight/30",
  Completed: "bg-accent/20 text-accent border-accent/30",
  New: "bg-muted text-muted-foreground border-border",
};

/* =======================
   PATIENT UID GENERATOR
======================= */
const generatePatientUID = (count: number) => {
  const year = new Date().getFullYear();
  const sequence = String(count + 1).padStart(3, "0");
  return `AYU-PAT-${year}-${sequence}`;
};

/* =======================
   CRITICAL VITALS CHECK
======================= */
const isCritical = (patient: Patient) => {
  const sugarCritical =
    patient.vitals.sugar < 70 || patient.vitals.sugar > 140;
  const pulseCritical =
    patient.vitals.pulse < 60 || patient.vitals.pulse > 100;
  return sugarCritical || pulseCritical;
};

/* =======================
   COMPONENT
======================= */
export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    bloodGroup: "",
    occupation: "",
    address: "",
  });

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPatient = () => {
    if (!newPatient.name || !newPatient.age || !newPatient.gender) return;

    const patient: Patient = {
      id: patients.length + 1,
      patient_uid: generatePatientUID(patients.length),
      name: newPatient.name,
      age: parseInt(newPatient.age),
      gender: newPatient.gender,
      contact: newPatient.contact,
      bloodGroup: newPatient.bloodGroup,
      occupation: newPatient.occupation,
      address: newPatient.address,
      vitals: {
        bp: "120/80",
        sugar: 90,
        pulse: 72,
      },
      prakriti: null,
      status: "New",
      avatar: newPatient.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      createdAt: new Date().toISOString().split("T")[0],
    };

    setPatients([patient, ...patients]);
    setNewPatient({
      name: "",
      age: "",
      gender: "",
      contact: "",
      bloodGroup: "",
      occupation: "",
      address: "",
    });
    setShowAddModal(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between">
          <h1 className="text-3xl font-semibold">Patient Management</h1>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4 mr-2" /> Add New Patient
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search patients..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredPatients.map((patient) => (
            <div
              key={patient.id}
              className={`bg-card p-4 rounded-xl border ${
                isCritical(patient) ? "border-red-500" : ""
              }`}
            >
              <h3 className="font-semibold">{patient.name}</h3>
              <p className="text-sm text-muted-foreground">
                {patient.patient_uid}
              </p>

              <p className="text-sm mt-1">
                {patient.age} yrs • {patient.gender}
              </p>

              <p className="text-sm text-muted-foreground">
                {patient.occupation}
              </p>

              <div className="mt-2 text-sm">
                <div>
                  BP: {patient.vitals.bp}
                </div>
                <div
                  className={
                    patient.vitals.sugar > 140 ||
                    patient.vitals.sugar < 70
                      ? "text-red-600 font-semibold"
                      : ""
                  }
                >
                  Sugar: {patient.vitals.sugar} mg/dL
                </div>
                <div
                  className={
                    patient.vitals.pulse > 100 ||
                    patient.vitals.pulse < 60
                      ? "text-red-600 font-semibold"
                      : ""
                  }
                >
                  Pulse: {patient.vitals.pulse} bpm
                </div>

                {isCritical(patient) && (
                  <div className="text-xs text-red-600 font-semibold mt-1">
                    ⚠️ Critical vitals
                  </div>
                )}
              </div>

              <div className="mt-3 text-xs text-muted-foreground">
                Address: {patient.address}
              </div>

              <div className="flex items-center gap-2 text-xs mt-2">
                <Calendar className="w-3 h-3" /> {patient.createdAt}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              className="bg-card p-6 rounded-xl w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold mb-4">Add New Patient</h2>

              <div className="space-y-3">
                <Input placeholder="Full Name" value={newPatient.name}
                  onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })} />
                <Input type="number" placeholder="Age" value={newPatient.age}
                  onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })} />
                <Select onValueChange={(value) => setNewPatient({ ...newPatient, gender: value })}>
                  <SelectTrigger><SelectValue placeholder="Gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Contact" value={newPatient.contact}
                  onChange={(e) => setNewPatient({ ...newPatient, contact: e.target.value })} />
                <Input placeholder="Occupation" value={newPatient.occupation}
                  onChange={(e) => setNewPatient({ ...newPatient, occupation: e.target.value })} />
                <Input placeholder="Address" value={newPatient.address}
                  onChange={(e) => setNewPatient({ ...newPatient, address: e.target.value })} />

                <Button className="w-full" onClick={handleAddPatient}>
                  Add Patient
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
