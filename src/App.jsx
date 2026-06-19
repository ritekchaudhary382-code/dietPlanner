import { useState } from "react";
import Groq from "groq-sdk";

// Initialize Groq using Vite's environment variable syntax
const groq = new Groq({ 
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export default function DietPlanner() {
  const [goal, setGoal] = useState("weight-loss");
  const [dietType, setDietType] = useState("balanced");
  const [calories, setCalories] = useState("2000");
  const [dietPlan, setDietPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateDietPlan(e) {
    e.preventDefault();
    setLoading(true);
    setDietPlan("");

    const prompt = `Act as an expert nutritionist. Create a detailed 1-day luxury meal plan (Breakfast, Lunch, Dinner, and Snacks) optimized for ${calories} calories. 
    The goal is ${goal.replace("-", " ")} and the dietary preference is ${dietType}. 
    Format the response with clear sections, include nutritional breakdown with macros (protein, carbs, fats), and make it elegant and easy to read.`;

    try {
      const response = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
      });
      setDietPlan(response.choices[0]?.message?.content || "No plan generated.");
    } catch (error) {
      console.error("Groq API Error:", error);
      setDietPlan("Failed to generate diet plan. Please check your API key setup.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="app-container">
        {/* Background Effects */}
        <div className="bg-glow bg-glow-1"></div>
        <div className="bg-glow bg-glow-2"></div>

        <div className="content-wrapper">
          {/* Header */}
          <header className="header">
            <div className="badge">Premium Nutrition</div>
            <h1 className="title">AI Diet Planner</h1>
            <p className="subtitle">Personalized meal plans crafted by artificial intelligence</p>
          </header>

          {/* Main Card */}
          <div className="main-card">
            <form onSubmit={generateDietPlan} className="form">
              {/* Input Cards Grid */}
              <div className="input-grid">
                {/* Goal Card */}
                <div className="input-card goal-card">
                  <label className="input-label">
                    <span className="label-icon">🎯</span>
                    Fitness Goal
                  </label>
                  <select value={goal} onChange={(e) => setGoal(e.target.value)} className="select-input">
                    <option value="weight-loss">🔥 Weight Loss</option>
                    <option value="muscle-gain">💪 Muscle Gain</option>
                    <option value="maintenance">⚖️ Maintenance</option>
                  </select>
                </div>

                {/* Diet Type Card */}
                <div className="input-card diet-card">
                  <label className="input-label">
                    <span className="label-icon">🌿</span>
                    Diet Preference
                  </label>
                  <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="select-input">
                    <option value="balanced">🍽️ Balanced</option>
                    <option value="vegetarian">🥬 Vegetarian</option>
                    <option value="vegan">🌱 Vegan</option>
                    <option value="keto">🥓 Keto</option>
                    <option value="paleo">🥩 Paleo</option>
                    <option value="mediterranean">🫒 Mediterranean</option>
                  </select>
                </div>
              </div>

              {/* Calories Card */}
              <div className="input-card calories-card">
                <label className="input-label">
                  <span className="label-icon">⚡</span>
                  Daily Calorie Target
                </label>
                <div className="calories-input-wrapper">
                  <input 
                    type="number" 
                    value={calories} 
                    onChange={(e) => setCalories(e.target.value)} 
                    className="calories-input"
                    placeholder="2000"
                    min="1000"
                    max="5000"
                  />
                  <span className="calories-unit">kcal</span>
                </div>
              </div>

              {/* Generate Button */}
              <button type="submit" disabled={loading} className={`generate-btn ${loading ? 'loading' : ''}`}>
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Crafting Your Plan...
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    Generate My Diet Plan
                    <span>✨</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Card */}
          {dietPlan && (
            <div className="results-card">
              <div className="results-header">
                <div className="results-icon">🎉</div>
                <div>
                  <h2 className="results-title">Your Personalized Diet Plan</h2>
                  <p className="results-subtitle">Tailored specifically for your goals and preferences</p>
                </div>
              </div>
              <div className="results-content">{dietPlan}</div>
              <div className="results-actions">
                <button 
                  className="action-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(dietPlan);
                    alert("Diet plan copied to clipboard!");
                  }}
                >
                  📋 Copy Plan
                </button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!dietPlan && !loading && (
            <div className="empty-state">
              <div className="empty-icon">🍽️</div>
              <p>Fill out the form above to generate your customized luxury meal plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Styles */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3a8a 0%, #312e81 50%, #1e1b4b 100%);
          padding: 3rem 1.5rem;
          font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .bg-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }

        .bg-glow-1 {
          top: -10%;
          right: -5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
        }

        .bg-glow-2 {
          bottom: -10%;
          left: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%);
        }

        .content-wrapper {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .header {
          text-align: center;
          margin-bottom: 4rem;
          animation: fadeInDown 0.8s ease-out;
        }

        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          padding: 0.5rem 1.5rem;
          borderRadius: 50px;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 20px rgba(251, 191, 36, 0.3);
          font-size: 0.875rem;
          font-weight: 600;
          color: #1e1b4b;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .title {
          font-size: 4rem;
          font-weight: 800;
          background: linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 1rem 0;
          letter-spacing: -2px;
          line-height: 1.1;
        }

        .subtitle {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.8);
          margin: 0;
          font-weight: 400;
          letter-spacing: 0.5px;
        }

        .main-card {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 32px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 1px rgba(255,255,255,0.1) inset;
          padding: 3rem;
          margin-bottom: 2.5rem;
          border: 1px solid rgba(255,255,255,0.1);
          animation: slideUpFade 0.8s ease-out 0.2s both;
        }

        .form {
          display: grid;
          gap: 2rem;
        }

        .input-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .input-card {
          padding: 1.75rem;
          border-radius: 20px;
          border: 2px solid;
          transition: all 0.3s ease;
        }

        .goal-card {
          background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
          border-color: rgba(59, 130, 246, 0.1);
        }

        .diet-card {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border-color: rgba(34, 197, 94, 0.1);
        }

        .calories-card {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          border-color: rgba(251, 191, 36, 0.2);
          padding: 2rem;
        }

        .input-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .goal-card .input-label { color: #1e40af; }
        .diet-card .input-label { color: #15803d; }
        .calories-card .input-label { color: #92400e; }

        .label-icon {
          font-size: 1.5rem;
        }

        .select-input {
          width: 100%;
          padding: 1rem 1.25rem;
          font-size: 1rem;
          font-weight: 500;
          border: 2px solid;
          border-radius: 14px;
          background: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
          outline: none;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .goal-card .select-input {
          border-color: #bfdbfe;
          color: #1e40af;
        }

        .diet-card .select-input {
          border-color: #bbf7d0;
          color: #15803d;
        }

        .select-input:hover {
          transform: translateY(-1px);
        }

        .select-input:focus {
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .goal-card .select-input:focus { border-color: #3b82f6; }
        .diet-card .select-input:focus { border-color: #22c55e; }

        .calories-input-wrapper {
          position: relative;
        }

        .calories-input {
          width: 100%;
          padding: 1rem 5rem 1rem 1.25rem;
          font-size: 1.5rem;
          font-weight: 700;
          border: 2px solid #fcd34d;
          border-radius: 14px;
          background: #ffffff;
          color: #92400e;
          transition: all 0.2s ease;
          font-family: inherit;
          outline: none;
          box-shadow: 0 2px 8px rgba(251, 191, 36, 0.15);
        }

        .calories-input:hover {
          transform: translateY(-1px);
        }

        .calories-input:focus {
          border-color: #f59e0b;
          box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
        }

        .calories-unit {
          position: absolute;
          right: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          font-weight: 600;
          color: #d97706;
          pointer-events: none;
        }

        .generate-btn {
          padding: 1.5rem 3rem;
          font-size: 1.25rem;
          font-weight: 700;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%);
          color: #ffffff;
          border: none;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4);
          font-family: inherit;
          margin-top: 0.5rem;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .generate-btn:not(.loading):hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(139, 92, 246, 0.5);
        }

        .generate-btn.loading {
          background: #9ca3af;
          cursor: not-allowed;
          box-shadow: none;
        }

        .spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255,255,255,0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .results-card {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 32px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          padding: 3rem;
          border: 1px solid rgba(255,255,255,0.1);
          animation: fadeInScale 0.6s ease-out;
        }

        .results-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid rgba(139, 92, 246, 0.1);
        }

        .results-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .results-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1e1b4b;
          margin: 0 0 0.25rem 0;
          letter-spacing: -0.5px;
        }

        .results-subtitle {
          font-size: 1rem;
          color: #64748b;
          margin: 0;
          font-weight: 500;
        }

        .results-content {
          white-space: pre-wrap;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          padding: 2rem;
          border-radius: 20px;
          line-height: 1.9;
          font-size: 1.05rem;
          color: #1e293b;
          border: 2px solid #e2e8f0;
          box-shadow: inset 0 2px 8px rgba(0,0,0,0.05);
        }

        .results-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          justify-content: center;
        }

        .action-btn {
          padding: 0.875rem 2rem;
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
          transition: all 0.3s ease;
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.4);
        }

        .empty-state {
          text-align: center;
          color: rgba(255,255,255,0.9);
          font-size: 1.125rem;
          padding: 3rem 2rem;
          background: rgba(255,255,255,0.05);
          border-radius: 24px;
          border: 2px dashed rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          animation: fadeIn 0.6s ease-in;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .empty-state p {
          margin: 0;
          font-weight: 500;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUpFade {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .title {
            font-size: 2.5rem !important;
          }
          .main-card, .results-card {
            padding: 2rem !important;
          }
          .input-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
