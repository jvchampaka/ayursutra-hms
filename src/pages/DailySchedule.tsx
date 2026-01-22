import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CalendarCheck } from "lucide-react";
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
interface ScheduleItem {
  id: number;
  time: string;
  therapy: string;
  patient: string;
  room: string;
}

/* =======================
   ROOM CONSTRAINTS
======================= */
const roomConstraints: Record<string, string[]> = {
  "Room 101": ["Vamana"],
  "Room 102": ["Virechana"],
  "Room 103": ["Abhyanga", "Swedana"],
  "Room 104": ["Nasya", "Pichu"],
};

/* =======================
   MASTER DATA
======================= */
const therapies = [
  "Vamana",
  "Virechana",
  "Abhyanga",
  "Swedana",
  "Nasya",
  "Pichu",
];

const rooms = Object.keys(roomConstraints);
const patients = ["Rajesh Kumar", "Priya Sharma"];
const timeSlots = ["09:00", "10:30", "14:00", "15:30"];

/* =======================
   COMPONENT
======================= */
export default function DailySchedule() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    time: "",
    therapy: "",
    patient: "",
    room: "",
  });

  /* =======================
     ADD SCHEDULE ITEM
  ======================= */
  const handleAdd = () => {
    if (!form.time || !form.therapy || !form.patient || !form.room) return;

    const allowedTherapies = roomConstraints[form.room];

    // ❌ ROOM CONSTRAINT CHECK
    if (!allowedTherapies.includes(form.therapy)) {
      setError(
        `${form.therapy} cannot be performed in ${form.room}. Allowed: ${allowedTherapies.join(", ")}`
      );
      return;
    }

    setSchedule([
      ...schedule,
      {
        id: schedule.length + 1,
        ...form,
      },
    ]);

    setForm({ time: "", therapy: "", patient: "", room: "" });
    setError(null);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-semibold">Daily Therapy Schedule</h1>
          <p className="text-muted-foreground">
            Room-based therapy allocation for the day
          </p>
        </motion.div>

        {/* Error */}
        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive flex gap-2">
            <AlertTriangle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select onValueChange={(v) => setForm({ ...form, time: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Time" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(v) => setForm({ ...form, therapy: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Therapy" />
            </SelectTrigger>
            <SelectContent>
              {therapies.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(v) => setForm({ ...form, patient: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Patient" />
            </SelectTrigger>
            <SelectContent>
              {patients.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(v) => setForm({ ...form, room: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Room" />
            </SelectTrigger>
            <SelectContent>
              {rooms.map((r) => (
                <SelectItem key={r} value={r}>{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleAdd} className="w-full md:w-auto">
          Add to Schedule
        </Button>

        {/* Schedule List */}
        <div className="space-y-3">
          {schedule.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 border rounded-xl bg-card flex justify-between items-center"
            >
              <div className="flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-primary" />
                <span className="font-medium">{item.time}</span>
                <span className="text-muted-foreground">
                  {item.therapy} – {item.patient}
                </span>
              </div>
              <span className="text-sm font-medium">{item.room}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
