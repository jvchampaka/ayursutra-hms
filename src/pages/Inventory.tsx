import { motion } from "framer-motion";
import { AlertTriangle, Package } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";

/* =======================
   TYPES
======================= */
interface Medicine {
  id: number;
  name: string;
  shortCode: string;
  currentStock: number;
  maxStock: number;
}

/* =======================
   MOCK INVENTORY DATA
======================= */
const medicines: Medicine[] = [
  { id: 1, name: "Triphala Churna", shortCode: "TPC", currentStock: 12, maxStock: 100 },
  { id: 2, name: "Dashamoola Kashaya", shortCode: "DK", currentStock: 8, maxStock: 80 },
  { id: 3, name: "Anu Taila", shortCode: "AT", currentStock: 25, maxStock: 60 },
  { id: 4, name: "Brahmi Vati", shortCode: "BV", currentStock: 5, maxStock: 50 },
  { id: 5, name: "Eranda Taila", shortCode: "ET", currentStock: 40, maxStock: 100 },
];

/* =======================
   COMPONENT
======================= */
export default function Inventory() {
  const getStockPercentage = (item: Medicine) =>
    Math.round((item.currentStock / item.maxStock) * 100);

  const isLowStock = (item: Medicine) =>
    getStockPercentage(item) <= 20;

  return (
    <MainLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-semibold">Inventory Management</h1>
          <p className="text-muted-foreground">
            Track medicine stock levels and low stock alerts
          </p>
        </motion.div>

        {/* Inventory Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-xl border overflow-hidden"
        >
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th className="text-left p-4">Medicine</th>
                <th className="text-left p-4">Code</th>
                <th className="text-left p-4">Current Stock</th>
                <th className="text-left p-4">Stock %</th>
                <th className="text-left p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((item) => {
                const percent = getStockPercentage(item);
                const low = isLowStock(item);

                return (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-muted/20 transition-colors"
                  >
                    <td className="p-4 flex items-center gap-2">
                      <Package className="w-4 h-4 text-primary" />
                      {item.name}
                    </td>
                    <td className="p-4">{item.shortCode}</td>
                    <td className="p-4">
                      {item.currentStock} / {item.maxStock}
                    </td>
                    <td className="p-4">
                      <span
                        className={`font-medium ${
                          low ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {percent}%
                      </span>
                    </td>
                    <td className="p-4">
                      {low ? (
                        <span className="flex items-center gap-1 text-red-600 font-medium">
                          <AlertTriangle className="w-4 h-4" />
                          Low Stock
                        </span>
                      ) : (
                        <span className="text-green-600 font-medium">
                          Sufficient
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      </div>
    </MainLayout>
  );
}
