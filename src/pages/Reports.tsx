import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* =======================
   MOCK BILLING DATA
======================= */
const billingData = [
  { month: "Jan", therapy: "Abhyanga", patients: 12, revenue: 24000 },
  { month: "Jan", therapy: "Basti", patients: 6, revenue: 36000 },
  { month: "Jan", therapy: "Shirodhara", patients: 8, revenue: 32000 },

  { month: "Feb", therapy: "Abhyanga", patients: 10, revenue: 20000 },
  { month: "Feb", therapy: "Nasya", patients: 7, revenue: 14000 },
  { month: "Feb", therapy: "Basti", patients: 5, revenue: 30000 },

  { month: "Mar", therapy: "Shirodhara", patients: 9, revenue: 36000 },
  { month: "Mar", therapy: "Abhyanga", patients: 11, revenue: 22000 },
];

/* =======================
   COMPONENT
======================= */
export default function Reports() {
  const [selectedMonth, setSelectedMonth] = useState("Jan");
  const [selectedTherapy, setSelectedTherapy] = useState("ALL");

  /* =======================
     FILTER LOGIC
  ======================= */
  const filteredData = billingData.filter(
    (item) =>
      item.month === selectedMonth &&
      (selectedTherapy === "ALL" || item.therapy === selectedTherapy)
  );

  const totalPatients = filteredData.reduce(
    (sum, item) => sum + item.patients,
    0
  );

  const totalRevenue = filteredData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  /* =======================
     CHART DATA
  ======================= */
  const chartData = filteredData.map((item) => ({
    therapy: item.therapy,
    revenue: item.revenue,
  }));

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-semibold">Monthly Revenue Reports</h1>
          <p className="text-muted-foreground">
            Financial analytics and therapy-wise revenue
          </p>
        </motion.div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger>
              <SelectValue placeholder="Select Month" />
            </SelectTrigger>
            <SelectContent>
              {["Jan", "Feb", "Mar"].map((m) => (
                <SelectItem key={m} value={m}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedTherapy} onValueChange={setSelectedTherapy}>
            <SelectTrigger>
              <SelectValue placeholder="Select Therapy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Therapies</SelectItem>
              {Array.from(new Set(billingData.map(b => b.therapy))).map(t => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card p-5 rounded-xl border">
            <Users className="w-6 h-6 text-primary mb-2" />
            <p className="text-2xl font-bold">{totalPatients}</p>
            <p className="text-sm text-muted-foreground">Patients Treated</p>
          </div>

          <div className="bg-card p-5 rounded-xl border">
            <TrendingUp className="w-6 h-6 text-accent mb-2" />
            <p className="text-2xl font-bold">₹{totalRevenue}</p>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </div>

          <div className="bg-card p-5 rounded-xl border">
            <Calendar className="w-6 h-6 text-highlight mb-2" />
            <p className="text-2xl font-bold">{selectedMonth}</p>
            <p className="text-sm text-muted-foreground">Selected Month</p>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Therapy-wise Revenue
          </h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="therapy" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
