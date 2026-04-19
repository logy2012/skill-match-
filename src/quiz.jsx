import { useState } from "react";

export default function Quiz() {
  const [result, setResult] = useState(null);

  const submitQuiz = async () => {
    const response = await fetch("http://127.0.0.1:5000/api/assessment/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        quiz: ["I like backend", "I like AI"]
      })
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div>
      <h2>Quiz Page</h2>

      <button onClick={submitQuiz}>
        Submit Quiz
      </button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}
const submitQuiz = async () => {
  const res = await fetch("http://127.0.0.1:5000/api/assessment/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      answers: [
        "backend",
        "ai",
        "db",
        "api",
        "problem solving"
      ]
    })
  });

  const data = await res.json();
  console.log("PERSONA RESULT:", data);
};