import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Loader } from '../../components/common/Loader';
import { Brain, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';

interface Question {
  id: number;
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "What type of projects do you enjoy working on the most?",
    options: [
      "Building user interfaces and web applications",
      "Working with data and analytics",
      "Creating algorithms and solving complex problems",
      "Designing and prototyping user experiences"
    ]
  },
  {
    id: 2,
    question: "How do you prefer to learn new technologies?",
    options: [
      "Reading documentation and tutorials",
      "Watching video courses",
      "Building projects hands-on",
      "Taking structured online courses"
    ]
  },
  {
    id: 3,
    question: "Which best describes your work style?",
    options: [
      "I prefer working independently",
      "I thrive in collaborative team environments",
      "I like a mix of both",
      "I enjoy leading and mentoring others"
    ]
  },
  {
    id: 4,
    question: "What motivates you most in your career?",
    options: [
      "Solving challenging technical problems",
      "Creating products that help people",
      "Continuous learning and growth",
      "Building innovative solutions"
    ]
  },
  {
    id: 5,
    question: "How comfortable are you with public speaking and presentations?",
    options: [
      "Very comfortable, I enjoy it",
      "Somewhat comfortable, I can manage",
      "Not very comfortable, I prefer written communication",
      "I actively avoid it"
    ]
  }
];

export function AssessmentPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      // Assessment complete
      setIsComplete(true);
    }
  };

  const generatePersona = () => {
    setIsLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      navigate('/student/persona');
    }, 2000);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <DashboardLayout role="student" userName="Alex Smith">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Career Assessment</h1>
          <p className="text-gray-600">Answer these questions to help us understand your strengths and career preferences</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Progress Bar */}
          <div className="h-2 bg-gray-100">
            <div 
              className="h-full bg-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="p-8">
            {!isComplete ? (
              <>
                {/* Question Counter */}
                <div className="flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                </div>

                {/* Question */}
                <div className="mb-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1 pt-2">
                      <h2 className="text-2xl font-semibold text-gray-900">
                        {questions[currentQuestion].question}
                      </h2>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className="w-full p-5 text-left bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-500 rounded-xl transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-900 font-medium group-hover:text-blue-900">
                            {option}
                          </span>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Previous Answers */}
                {answers.length > 0 && (
                  <div className="pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">Progress:</p>
                    <div className="flex gap-2">
                      {answers.map((_, index) => (
                        <div key={index} className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                      ))}
                      {[...Array(questions.length - answers.length)].map((_, index) => (
                        <div key={index} className="w-8 h-8 bg-gray-100 rounded-full"></div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Complete!</h2>
                <p className="text-xl text-gray-600 mb-8">
                  Great job! You've answered all questions. Let's generate your career persona.
                </p>
                
                {isLoading ? (
                  <div className="space-y-4">
                    <Loader size="lg" />
                    <p className="text-gray-600">Analyzing your responses...</p>
                    <div className="max-w-md mx-auto space-y-2">
                      <p className="text-sm text-gray-500">✓ Processing answers</p>
                      <p className="text-sm text-gray-500">✓ Identifying strengths</p>
                      <p className="text-sm text-gray-500">✓ Matching career paths</p>
                      <p className="text-sm text-blue-600 font-medium">Generating your persona...</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={generatePersona}
                    className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg inline-flex items-center gap-2"
                  >
                    Generate My Persona
                    <Brain className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Pro Tips</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Be honest in your answers for the most accurate persona</li>
            <li>• There are no right or wrong answers</li>
            <li>• You can retake the assessment anytime</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
