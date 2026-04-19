import { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import { Target, TrendingUp, TrendingDown, Briefcase, Download } from "lucide-react";

type Persona = {
  title: string;
  description: string;
  matchScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendedRoles: string[];
};

export function PersonaPage() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("API CALLED")
    fetch("http://127.0.0.1:5000/api/persona", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quiz: ["I like backend", "I like AI"],
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data); // 👈 مهم للتأكد
        setPersona(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Loading
  if (loading) {
    return (
      <DashboardLayout role="student" userName="Alex Smith">
        <div className="text-center py-20">Loading persona...</div>
      </DashboardLayout>
    );
  }

  // Error / no data
  if (!persona) {
    return (
      <DashboardLayout role="student" userName="Alex Smith">
        <div className="text-center py-20 text-red-500">
          Failed to load persona
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Career Persona
          </h1>
          <p className="text-gray-600">
            Based on your AI assessment, here's your unique career profile
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-8 text-white shadow-lg">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-8 h-8" />
                <h2 className="text-3xl font-bold">{persona.title}</h2>
              </div>
              <p className="text-lg text-blue-50">{persona.description}</p>
            </div>

            <div className="text-center bg-white/20 rounded-lg p-4">
              <p className="text-sm mb-1">Match Score</p>
              <p className="text-4xl font-bold">{persona.matchScore}</p>
            </div>
          </div>
        </div>

        {/* Strengths */}
        <div className="bg-white rounded-xl p-6 border">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <TrendingUp /> Your Strengths
          </h3>

          {persona.strengths?.map((s, i) => (
            <div key={i} className="p-3 bg-green-50 rounded mb-2">
              {s}
            </div>
          ))}
        </div>

        {/* Weaknesses */}
        <div className="bg-white rounded-xl p-6 border">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <TrendingDown /> Areas for Growth
          </h3>

          {persona.weaknesses?.map((w, i) => (
            <div key={i} className="p-3 bg-orange-50 rounded mb-2">
              {w}
            </div>
          ))}
        </div>

        {/* Roles */}
        <div className="bg-white rounded-xl p-6 border">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Briefcase /> Recommended Roles
          </h3>

          {persona.recommendedRoles?.map((r, i) => (
            <div key={i} className="p-3 bg-blue-50 rounded mb-2">
              {r}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}