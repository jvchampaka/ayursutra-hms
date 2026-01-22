import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";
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
type TherapyPhase = "POORVA" | "PRADHANA" | "PASCHAT";

interface Appointment {
  id: number;
  therapy: string;
  therapyPhase: TherapyPhase;
  patient: string;
  patientGender: string;
  therapist: string;
  therapistGender: string;
  doctor: string;
  room: string;
  day: number;
}

/* =======================
   MASTER DATA
======================= */
const therapies: {
  name: string;
  phase: TherapyPhase;
  genderRestricted: boolean;
}[] = [
  { name: "Abhyanga", phase: "POORVA", genderRestricted: true },
  { name: "Swedana", phase: "POORVA", genderRestricted: false },

  { name: "Basti", phase: "PRADHANA", genderRestricted: true },
  { name: "Vamana", phase: "PRADHANA", genderRestricted: true },

  { name: "Nasya", phase: "PASCHAT", genderRestricted: false },
  { name: "Shirodhara", phase: "PASCHAT", genderRestricted: false },
];

const staff = [
  { name: "Anil", prefix: "Mr", role: "THERAPIST", gender: "Male" },
  { name: "Meera", prefix: "Ms", role: "THERAPIST", gender: "Female" },
  { name: "Suresh", prefix: "Dr", role: "DOCTOR", gender: "Male" },
];

const patients = [
  { name: "Rajesh Kumar", gender: "Male" },
  { name: "Priya Sharma", gender: "Female" },
];

const rooms = ["Room 101", "Room 102", "Room 103"];

/* =======================
   COMPONENT
======================= */
export default function Scheduler() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [conflict, setConflict] = useState<string | null>(null);

  const [newAppointment, setNewAppointment] = useState({
    therapy: "",
    patient: "",
    therapist: "",
    doctor: "",
    room: "",
    day: 0,
  });

  /* =======================
     SEQUENCE VALIDATION
  ======================= */
  const getLastPhaseForPatient = (patient: string): TherapyPhase | null => {
    const history = appointments.filter(a => a.patient === patient);
    if (history.length === 0) return null;
    return history[history.length - 1].therapyPhase;
  };

  const validateSequence = (
    patient: string,
    phase: TherapyPhase
  ): string | null => {
    const lastPhase = getLastPhaseForPatient(patient);

    if (!lastPhase && phase !== "POORVA") {
      return "Treatment must start with Poorvakarma.";
    }

    if (lastPhase === "POORVA" && phase === "PASCHAT") {
      return "Pradhanakarma must be completed before Paschatkarma.";
    }

    if (lastPhase === "PASCHAT") {
      return "Treatment already completed.";
    }

    return null;
  };

  /* =======================
     ADD APPOINTMENT
  ======================= */
  const handleAddAppointment = () => {
    const therapy = therapies.find(t => t.name === newAppointment.therapy);
    const patient = patients.find(p => p.name === newAppointment.patient);
    const therapist = staff.find(
      s =>
        s.role === "THERAPIST" &&
        `${s.prefix}. ${s.name}` === newAppointment.therapist
    );

    if (!therapy || !patient || !therapist) return;

    // 🔒 Sequence enforcement
    const sequenceError = validateSequence(patient.name, therapy.phase);
    if (sequenceError) {
      setConflict(sequenceError);
      return;
    }

    const newEntry: Appointment = {
      id: appointments.length + 1,
      therapy: therapy.name,
      therapyPhase: therapy.phase,
      patient: patient.name,
      patientGender: patient.gender,
      therapist: newAppointment.therapist,
      therapistGender: therapist.gender,
      doctor: newAppointment.doctor,
      room: newAppointment.room,
      day: newAppointment.day,
    };

    setAppointments(prev => [...prev, newEntry]);
    setShowAddModal(false);
    setConflict(null);
    setNewAppointment({
      therapy: "",
      patient: "",
      therapist: "",
      doctor: "",
      room: "",
      day: 0,
    });
  };

  /* =======================
     UI
  ======================= */
  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold">Therapy Scheduler</h1>

        <Button onClick={() => setShowAddModal(true)}>
          Add Therapy
        </Button>

        {appointments.map(a => (
          <div key={a.id} className="p-3 border rounded-lg">
            <p className="font-semibold">
              {a.patient} – {a.therapy} ({a.therapyPhase})
            </p>
            <p className="text-sm text-muted-foreground">
              Therapist: {a.therapist} | Doctor: {a.doctor} | Room: {a.room}
            </p>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <motion.div className="bg-card p-6 rounded-xl w-full max-w-md">
              <h2 className="text-lg font-semibold mb-4">
                Schedule Therapy
              </h2>

              {conflict && (
                <div className="mb-3 p-3 bg-destructive/10 text-destructive rounded">
                  <AlertTriangle className="inline w-4 h-4 mr-1" />
                  {conflict}
                </div>
              )}

              <div className="space-y-3">
                <Select onValueChange={v => setNewAppointment({ ...newAppointment, therapy: v })}>
                  <SelectTrigger><SelectValue placeholder="Therapy" /></SelectTrigger>
                  <SelectContent>
                    {therapies.map(t => (
                      <SelectItem key={t.name} value={t.name}>
                        {t.name} ({t.phase})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={v => setNewAppointment({ ...newAppointment, patient: v })}>
                  <SelectTrigger><SelectValue placeholder="Patient" /></SelectTrigger>
                  <SelectContent>
                    {patients.map(p => (
                      <SelectItem key={p.name} value={p.name}>{p.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={v => setNewAppointment({ ...newAppointment, therapist: v })}>
                  <SelectTrigger><SelectValue placeholder="Therapist" /></SelectTrigger>
                  <SelectContent>
                    {staff.filter(s => s.role === "THERAPIST").map(s => (
                      <SelectItem key={s.name} value={`${s.prefix}. ${s.name}`}>
                        {s.prefix}. {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={v => setNewAppointment({ ...newAppointment, doctor: v })}>
                  <SelectTrigger><SelectValue placeholder="Doctor" /></SelectTrigger>
                  <SelectContent>
                    {staff.filter(s => s.role === "DOCTOR").map(s => (
                      <SelectItem key={s.name} value={`${s.prefix}. ${s.name}`}>
                        {s.prefix}. {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={v => setNewAppointment({ ...newAppointment, room: v })}>
                  <SelectTrigger><SelectValue placeholder="Room" /></SelectTrigger>
                  <SelectContent>
                    {rooms.map(r => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button className="w-full" onClick={handleAddAppointment}>
                  Schedule
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
