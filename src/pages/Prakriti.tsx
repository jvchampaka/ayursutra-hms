import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Activity, Check } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PrakritiChart } from "@/components/prakriti/PrakritiChart";
import { useAuth } from "@/context/AuthContext";

/* =======================
   TYPES
======================= */
interface Question {
  id: number;
  question: string;
  category: string;
  options: {
    text: string;
    vata: number;
    pitta: number;
    kapha: number;
  }[];
}

/* =======================
   QUESTIONS (FULL – IMPORTANT)
======================= */
const questions: Question[] = [
  {
    id: 1,
    question: "What best describes your body frame?",
    category: "Physical Constitution",
    options: [
      { text: "Thin, light, difficulty gaining weight", vata: 3, pitta: 0, kapha: 0 },
      { text: "Medium build, muscular", vata: 0, pitta: 3, kapha: 0 },
      { text: "Large frame, gains weight easily", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 2,
    question: "How would you describe your skin?",
    category: "Physical Constitution",
    options: [
      { text: "Dry, rough, cool", vata: 3, pitta: 0, kapha: 0 },
      { text: "Warm, oily, sensitive", vata: 0, pitta: 3, kapha: 0 },
      { text: "Smooth, moist, thick", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 3,
    question: "What is your appetite like?",
    category: "Digestion",
    options: [
      { text: "Irregular, variable", vata: 3, pitta: 0, kapha: 0 },
      { text: "Strong, sharp", vata: 0, pitta: 3, kapha: 0 },
      { text: "Slow but steady", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 4,
    question: "How is your digestion?",
    category: "Digestion",
    options: [
      { text: "Gas, bloating, constipation", vata: 3, pitta: 0, kapha: 0 },
      { text: "Acidity, heartburn", vata: 0, pitta: 3, kapha: 0 },
      { text: "Heavy, slow digestion", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 5,
    question: "How is your sleep?",
    category: "Sleep",
    options: [
      { text: "Light, disturbed", vata: 3, pitta: 0, kapha: 0 },
      { text: "Moderate, refreshing", vata: 0, pitta: 3, kapha: 0 },
      { text: "Deep, long", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 6,
    question: "How do you handle stress?",
    category: "Mental Nature",
    options: [
      { text: "Anxious, fearful", vata: 3, pitta: 0, kapha: 0 },
      { text: "Angry, irritable", vata: 0, pitta: 3, kapha: 0 },
      { text: "Calm, withdrawn", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 7,
    question: "How is your memory?",
    category: "Mental Nature",
    options: [
      { text: "Quick to forget", vata: 3, pitta: 0, kapha: 0 },
      { text: "Sharp, focused", vata: 0, pitta: 3, kapha: 0 },
      { text: "Slow but permanent", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 8,
    question: "How do you speak?",
    category: "Communication",
    options: [
      { text: "Fast, talkative", vata: 3, pitta: 0, kapha: 0 },
      { text: "Clear, convincing", vata: 0, pitta: 3, kapha: 0 },
      { text: "Slow, thoughtful", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 9,
    question: "How is your energy level?",
    category: "Energy",
    options: [
      { text: "Variable, low stamina", vata: 3, pitta: 0, kapha: 0 },
      { text: "Intense, driven", vata: 0, pitta: 3, kapha: 0 },
      { text: "Steady, enduring", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
  {
    id: 10,
    question: "Which climate do you prefer?",
    category: "Environment",
    options: [
      { text: "Warm, moist", vata: 3, pitta: 0, kapha: 0 },
      { text: "Cool, airy", vata: 0, pitta: 3, kapha: 0 },
      { text: "Warm, dry", vata: 0, pitta: 0, kapha: 3 },
    ],
  },
];

/* =======================
   COMPONENT
======================= */
export default function Prakriti() {
  const { role } = useAuth();

  /* 🔒 ROLE PROTECTION */
  if (role !== "DOCTOR" && role !== "ADMIN") {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-red-600">Access Denied</h2>
            <p className="mt-2 text-muted-foreground">
              Only Doctors or Admins can access Prakriti Assessment.
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  /* =======================
     STATE
  ======================= */
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [showResults, setShowResults] = useState(false);
  const [scores, setScores] = useState({ vata: 0, pitta: 0, kapha: 0 });

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (index: number) => {
    const updated = [...answers];
    updated[currentQuestion] = index;
    setAnswers(updated);
  };

  const handleSubmit = () => {
    let v = 0, p = 0, k = 0;

    answers.forEach((ans, i) => {
      if (ans !== null) {
        v += questions[i].options[ans].vata;
        p += questions[i].options[ans].pitta;
        k += questions[i].options[ans].kapha;
      }
    });

    const total = v + p + k || 1;

    setScores({
      vata: Math.round((v / total) * 100),
      pitta: Math.round((p / total) * 100),
      kapha: Math.round((k / total) * 100),
    });

    setShowResults(true);
  };

  const dominant =
    scores.vata >= scores.pitta && scores.vata >= scores.kapha
      ? "Vata"
      : scores.pitta >= scores.kapha
      ? "Pitta"
      : "Kapha";

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-semibold text-center">
          Prakriti Assessment
        </h1>

        {!showResults ? (
          <>
            <Progress value={progress} />
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                className="bg-card p-6 rounded-xl border"
              >
                <h2 className="text-xl font-semibold mb-4">
                  {questions[currentQuestion].question}
                </h2>

                <div className="space-y-3">
                  {questions[currentQuestion].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      className={`w-full p-4 rounded-xl border text-left ${
                        answers[currentQuestion] === i
                          ? "border-primary bg-primary/10"
                          : "hover:border-primary/50"
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between">
              <Button
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(q => q - 1)}
              >
                <ChevronLeft className="w-4 h-4 mr-2" /> Previous
              </Button>

              {currentQuestion === questions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={answers.includes(null)}
                >
                  Complete
                </Button>
              ) : (
                <Button onClick={() => setCurrentQuestion(q => q + 1)}>
                  Next <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </>
        ) : (
          <>
            <PrakritiChart scores={scores} />
            <p className="text-center text-lg">
              Dominant Dosha: <strong>{dominant}</strong>
            </p>
          </>
        )}
      </div>
    </MainLayout>
  );
}
