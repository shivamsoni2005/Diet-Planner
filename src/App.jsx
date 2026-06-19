import { useState, useEffect } from "react";
import Groq from "groq-sdk";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "Weight Loss",
    dietPreference: "Omnivore",
    activityLevel: "Moderate"
  });
  
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGoalClick = (goal) => {
    setFormData(prev => ({
      ...prev,
      goal: goal
    }));
  };

  const generateDietPlan = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.age || !formData.height || !formData.weight || !formData.gender) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const groq = new Groq({
        apiKey: import.meta.env.VITE_GROQ_API_KEY,
        dangerouslyAllowBrowser: true,
      });

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `
Generate a personalized ${formData.dietPreference} diet plan.

Details:
- Name: ${formData.name}
- Age: ${formData.age}
- Gender: ${formData.gender}
- Height: ${formData.height} cm
- Weight: ${formData.weight} kg
- Goal: ${formData.goal}
- Diet Preference: ${formData.dietPreference}
- Activity Level: ${formData.activityLevel}

Provide a detailed plan with:
1. Daily calorie target
2. Macronutrients breakdown (Protein, Carbs, Fats in grams)
3. Three detailed meals (Breakfast, Lunch, Dinner) with:
   - Meal name
   - Ingredients and portions
   - Calories and protein content
   - Suggested timing
4. Hydration recommendations

Format the response in a structured way with clear sections.
            `,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

      const planContent = chatCompletion.choices[0]?.message?.content || "No response received.";
      setDietPlan(planContent);
    } catch (error) {
      console.error(error);
      setDietPlan("Error generating diet plan. Please try again.");
    }

    setLoading(false);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.005;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.005;
      const elements = document.querySelectorAll('.animate-bounce-slow');
      elements.forEach(el => {
        el.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9fb] overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm transition-all duration-300">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
          <div className="font-bold text-2xl text-[#006c49] cursor-pointer active:scale-95 transition-transform">
            VitalityAI
          </div>
          <div className="hidden md:flex items-center gap-8 text-base">
            <a className="text-[#006c49] font-bold border-b-2 border-[#006c49] pb-1 transition-colors" href="#">
              Home
            </a>
            <a className="text-[#3c4a42] hover:text-[#006c49] transition-colors" href="#planner">
              Diet Planner
            </a>
            <a className="text-[#3c4a42] hover:text-[#006c49] transition-colors" href="#">
              Nutrition Tips
            </a>
            <a className="text-[#3c4a42] hover:text-[#006c49] transition-colors" href="#">
              BMI Calculator
            </a>
            <a className="text-[#3c4a42] hover:text-[#006c49] transition-colors" href="#">
              Healthy Recipes
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-[#3c4a42] hover:text-[#006c49] px-4 py-2 transition-colors">
              Login
            </button>
            <button className="bg-gradient-to-br from-[#006c49] to-[#10b981] text-white px-6 py-2.5 rounded-full shadow-lg hover:opacity-90 active:scale-95 transition-all">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/10 text-[#006c49] text-xs font-semibold mb-6">
                <span className="text-[18px]">✨</span>
                Next-Gen AI Nutrition
              </span>
              <h1 className="text-5xl font-bold text-[#191c1e] mb-6 leading-tight">
                Your Personal <span className="bg-gradient-to-r from-[#006c49] to-[#457000] bg-clip-text text-transparent">AI Diet Planner</span>
              </h1>
              <p className="text-lg text-[#3c4a42] mb-10 max-w-xl">
                Experience clinical optimism through data-driven nutrition. Our AI analyzes your unique biology and goals to create hyper-personalized meal plans that actually taste great.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  className="bg-gradient-to-br from-[#006c49] to-[#10b981] text-white px-8 py-4 rounded-[20px] text-center shadow-xl hover:shadow-[#006c49]/20 transition-all active:scale-95"
                  href="#planner"
                >
                  Generate Diet Plan
                </a>
                <button className="bg-white border-2 border-[#006c49]/20 text-[#006c49] px-8 py-4 rounded-[20px] text-center hover:bg-[#006c49]/5 transition-all active:scale-95">
                  Explore Nutrition Tips
                </button>
              </div>
            </div>
            <div className="relative lg:h-[600px] flex items-center justify-center">
              <div className="animate-bounce-slow bg-white/70 backdrop-blur-[20px] border border-white/40 shadow-2xl rounded-[20px] p-6 w-full max-w-md relative z-10 transition-transform duration-200">
                <img 
                  className="w-full h-auto rounded-[20px] shadow-2xl" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMrPNxmuibFfLeSA0h6ocK7Pg58RpC4-OD8PboGM5NilMAH740KYtSprvNc8yDZApZoNgY8c40XCMs5AMA3SQrj_mEJ_g_eKlpp05rL7V4scxWmtyA_U739XTTi7PQ0kZMOdviek6W_4ceU04RpdPlxkW5uu5BTko4dAJ5zbzWCVIyB73FrCipq8u5wy6H4JoGvNb3gwhFtBX0aV9kB3b6SBrGVlLfG6ybSnwXUqfRwjSAqRsSapb36kdW_wWjHUkEXtoLBOfcMAdW"
                  alt="Premium diet planning illustration"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#acf847] opacity-20 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#4edea3] opacity-30 blur-3xl rounded-full"></div>
            </div>
          </div>
        </section>

        {/* AI Diet Planner Section */}
        <section className="py-16 px-6 bg-white" id="planner">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-semibold mb-4">Precision Nutrition Planner</h2>
              <p className="text-[#3c4a42] max-w-2xl mx-auto">
                Input your clinical data to let our AI engineer a lifestyle plan tailored to your metabolic signature.
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* Form Card */}
              <div className="xl:col-span-5 bg-white/70 backdrop-blur-[20px] border border-white/40 shadow-xl rounded-[20px] p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#006c49] to-[#10b981] flex items-center justify-center text-white">
                    <span className="text-xl">📊</span>
                  </div>
                  <h3 className="text-2xl font-semibold">Your Profile</h3>
                </div>
                
                <form className="space-y-6" onSubmit={generateDietPlan}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Full Name</label>
                      <input 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] focus:border-[#006c49] transition-all"
                        placeholder="e.g. Alex Rivera"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Age</label>
                      <input 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] focus:border-[#006c49] transition-all"
                        placeholder="28"
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Gender</label>
                      <select 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] focus:border-[#006c49] transition-all"
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Height (cm)</label>
                      <input 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] focus:border-[#006c49] transition-all"
                        placeholder="180"
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Weight (kg)</label>
                      <input 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] focus:border-[#006c49] transition-all"
                        placeholder="75"
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Primary Goal</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        className={`border-2 py-3 rounded-lg text-center font-medium transition-all ${
                          formData.goal === 'Weight Loss' 
                            ? 'border-[#006c49] bg-[#006c49]/5 text-[#006c49]' 
                            : 'border-[#bbcabf] hover:border-[#006c49]'
                        }`}
                        type="button"
                        onClick={() => handleGoalClick('Weight Loss')}
                      >
                        Weight Loss
                      </button>
                      <button 
                        className={`border-2 py-3 rounded-lg text-center font-medium transition-all ${
                          formData.goal === 'Muscle Gain' 
                            ? 'border-[#006c49] bg-[#006c49]/5 text-[#006c49]' 
                            : 'border-[#bbcabf] hover:border-[#006c49]'
                        }`}
                        type="button"
                        onClick={() => handleGoalClick('Muscle Gain')}
                      >
                        Muscle Gain
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Diet Preference</label>
                      <select 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] transition-all"
                        name="dietPreference"
                        value={formData.dietPreference}
                        onChange={handleInputChange}
                      >
                        <option value="Omnivore">Omnivore</option>
                        <option value="Keto">Keto</option>
                        <option value="Vegan">Vegan</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Paleo">Paleo</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-[#3c4a42] mb-2">Activity Level</label>
                      <select 
                        className="w-full bg-white/50 border border-[#6c7a71] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#006c49] transition-all"
                        name="activityLevel"
                        value={formData.activityLevel}
                        onChange={handleInputChange}
                      >
                        <option value="Sedentary">Sedentary</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Active">Active</option>
                        <option value="Very Active">Very Active</option>
                      </select>
                    </div>
                  </div>
                  
                  <button 
                    className="w-full bg-gradient-to-br from-[#006c49] to-[#10b981] text-white py-4 rounded-[20px] font-semibold text-lg shadow-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={loading}
                  >
                    <span className="text-xl">✨</span>
                    {loading ? 'Generating Your Plan...' : 'Generate My Plan'}
                  </button>
                </form>
              </div>

              {/* Result Card */}
              <div className="xl:col-span-7 bg-white/70 backdrop-blur-[20px] border border-[#006c49]/20 shadow-xl rounded-[20px] p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#006c49] to-[#10b981] opacity-10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                
                {!dietPlan && !loading && (
                  <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                    <div className="w-20 h-20 rounded-full bg-[#006c49]/10 flex items-center justify-center text-4xl mb-6">
                      🍽️
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">Your AI Plan Awaits</h3>
                    <p className="text-[#3c4a42] max-w-md">
                      Fill in your profile details and click "Generate My Plan" to receive your personalized nutrition roadmap powered by advanced AI.
                    </p>
                  </div>
                )}
                
                {loading && (
                  <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[400px]">
                    <div className="w-16 h-16 border-4 border-[#006c49]/20 border-t-[#006c49] rounded-full animate-spin mb-6"></div>
                    <h3 className="text-2xl font-semibold mb-2">Analyzing Your Profile</h3>
                    <p className="text-[#3c4a42]">Our AI is crafting your perfect nutrition plan...</p>
                  </div>
                )}
                
                {dietPlan && !loading && (
                  <div className="relative z-10">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                      <div>
                        <h3 className="text-2xl font-semibold">Your AI Daily Plan</h3>
                        <p className="text-[#006c49] font-medium">Calculated for Optimal Metabolic Efficiency</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="p-2.5 rounded-full border border-[#6c7a71] hover:bg-[#edeef0] transition-colors"
                          onClick={() => navigator.share && navigator.share({ text: dietPlan })}
                        >
                          <span className="text-xl">📤</span>
                        </button>
                        <button 
                          className="p-2.5 rounded-full border border-[#6c7a71] hover:bg-[#edeef0] transition-colors"
                          onClick={() => {
                            const blob = new Blob([dietPlan], { type: 'text/plain' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'my-diet-plan.txt';
                            a.click();
                          }}
                        >
                          <span className="text-xl">📥</span>
                        </button>
                      </div>
                    </div>

                    <div className="prose max-w-none">
                      <div className="whitespace-pre-wrap text-[#191c1e] leading-relaxed bg-white/50 rounded-[20px] p-6 border border-[#e1e2e4]">
                        {dietPlan}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-16 px-6 bg-[#f8f9fb]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-4xl font-semibold mb-4">Unrivaled Intelligence</h2>
              <p className="text-[#3c4a42] max-w-xl">
                Harnessing advanced neural networks to decode the complexities of human metabolism and nutrition science.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/70 backdrop-blur-[20px] border border-white/40 shadow-xl rounded-[20px] p-8 group hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-[#006c49]/10 flex items-center justify-center text-[#006c49] mb-6 transition-transform group-hover:scale-110">
                  <span className="text-4xl">🧠</span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">AI Recommendations</h3>
                <p className="text-[#3c4a42]">
                  Our core engine evolves daily, learning from your feedback to provide increasingly precise nutritional adjustments.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-[20px] border border-white/40 shadow-xl rounded-[20px] p-8 group hover:-translate-y-2 transition-all duration-300 md:translate-y-8">
                <div className="w-14 h-14 rounded-2xl bg-[#acf847]/20 flex items-center justify-center text-[#416900] mb-6 transition-transform group-hover:scale-110">
                  <span className="text-4xl">🍴</span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">Personalized Plans</h3>
                <p className="text-[#3c4a42]">
                  Forget template-based dieting. Every macro, ingredient, and timing is calculated specifically for your biology.
                </p>
              </div>
              
              <div className="bg-white/70 backdrop-blur-[20px] border border-white/40 shadow-xl rounded-[20px] p-8 group hover:-translate-y-2 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-[#fc7c78]/20 flex items-center justify-center text-[#a43a3a] mb-6 transition-transform group-hover:scale-110">
                  <span className="text-4xl">📊</span>
                </div>
                <h3 className="text-2xl font-semibold mb-3">Nutrition Analysis</h3>
                <p className="text-[#3c4a42]">
                  Deep-dive into your micronutrient intake with detailed charts and clinical insights into your mineral and vitamin levels.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#006c49] to-[#10b981] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready for Clinical Optimism?
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                Join 50,000+ individuals who have transformed their health through AI-engineered nutrition.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-white text-[#006c49] px-10 py-4 rounded-[20px] font-semibold text-lg shadow-xl hover:bg-[#edeef0] transition-all active:scale-95">
                  Get Started Free
                </button>
                <button className="bg-[#10b981]/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-[20px] font-semibold text-lg hover:bg-white/10 transition-all active:scale-95">
                  Talk to an Expert
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#bbcabf]/30 mt-16 rounded-t-3xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 max-w-7xl mx-auto px-6 py-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold text-[#006c49] mb-6">VitalityAI</div>
            <p className="text-base text-[#3c4a42] mb-6">
              Empowering individuals through AI-driven nutrition science and clinical-grade health insights.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#edeef0] flex items-center justify-center text-[#006c49] cursor-pointer hover:bg-[#006c49] hover:text-white transition-all">
                <span className="text-xl">🌐</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#edeef0] flex items-center justify-center text-[#006c49] cursor-pointer hover:bg-[#006c49] hover:text-white transition-all">
                <span className="text-xl">👥</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#191c1e] mb-6 uppercase tracking-wider">Product</h4>
            <ul className="space-y-4 text-base text-[#3c4a42]">
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Home</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#planner">Diet Planner</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Healthy Recipes</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Nutrition Tips</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-[#191c1e] mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-4 text-base text-[#3c4a42]">
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">FAQ</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Contact</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-[#006c49] transition-colors underline-offset-4 hover:underline" href="#">Terms</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-[#191c1e] mb-6 uppercase tracking-wider">Stay Vital</h4>
            <p className="text-base text-[#3c4a42] mb-4">Get AI-curated nutrition news weekly.</p>
            <div className="relative">
              <input 
                className="w-full bg-[#edeef0] border-transparent rounded-lg py-3 px-4 focus:ring-2 focus:ring-[#006c49] focus:bg-white transition-all"
                placeholder="Email address"
                type="email"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-[#006c49] text-white rounded-md hover:bg-[#10b981] transition-colors">
                <span className="text-xl">→</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-8 border-t border-[#bbcabf]/10 text-center text-xs text-[#3c4a42]/60 italic">
          © 2024 VitalityAI. All rights reserved. Powered by AI for clinical optimism.
        </div>
      </footer>
    </div>
  );
}

export default App;
