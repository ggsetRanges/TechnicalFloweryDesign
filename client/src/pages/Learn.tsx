import { useState } from "react";
import { ChevronRight, X, ThumbsUp, ThumbsDown, BookOpen, AlertTriangle } from "lucide-react";

interface Article {
  id: string;
  title: string;
  readTime: string;
  content: string;
}

interface Category {
  id: string;
  title: string;
  icon: string;
  color: string;
  articles: Article[];
}

const categories: Category[] = [
  {
    id: "autophagy",
    title: "Understanding Autophagy",
    icon: "🧬",
    color: "#7B61FF",
    articles: [
      {
        id: "what-is",
        title: "What is Autophagy?",
        readTime: "5 min",
        content:
          "Autophagy (from Greek auto- 'self' and phagein 'to eat') is a natural cellular process where your body breaks down and recycles damaged or unnecessary cellular components.\n\nIn 2016, Japanese cell biologist Yoshinori Ohsumi won the Nobel Prize in Physiology or Medicine for his discoveries of the mechanisms of autophagy. His groundbreaking work revealed how cells recycle their own components — a process essential for cellular renewal and health.\n\nDuring autophagy, cells create specialized structures called autophagosomes that engulf damaged proteins, organelles, and other cellular debris. These are then transported to lysosomes where they're broken down and recycled into new building blocks for the cell.\n\nThis process is critical for:\n• Removing damaged proteins that can cause disease\n• Recycling cellular waste into usable energy\n• Fighting infections by destroying intracellular pathogens\n• Preventing neurodegenerative diseases\n• Slowing the aging process at a cellular level",
      },
      {
        id: "fasting-triggers",
        title: "How Fasting Triggers Autophagy",
        readTime: "4 min",
        content:
          "Fasting is one of the most powerful natural triggers for autophagy. Here's how it works:\n\n**AMPK Activation**: When you fast, your cellular energy sensor AMPK (adenosine monophosphate-activated protein kinase) is activated. AMPK acts as a master switch that turns on autophagy pathways.\n\n**mTOR Inhibition**: The mTOR (mechanistic target of rapamycin) pathway is a major growth signaling pathway. When you eat, especially protein, mTOR is activated and autophagy is suppressed. During fasting, mTOR activity decreases, removing the brake on autophagy.\n\n**Insulin Reduction**: Fasting lowers insulin levels significantly. High insulin inhibits autophagy, so when insulin drops during a fast, autophagy is free to ramp up.\n\n**The Timeline**: Research suggests autophagy begins to increase significantly after about 12-16 hours of fasting, with more dramatic increases at 24-48 hours. The exact timing varies between individuals based on factors like metabolic health, activity level, and diet composition.",
      },
      {
        id: "science",
        title: "The Science Behind Cellular Cleanup",
        readTime: "6 min",
        content:
          "The process of autophagy involves several sophisticated cellular mechanisms:\n\n**Initiation**: Nutrient deprivation signals trigger the ULK1 complex, which begins the autophagy cascade.\n\n**Nucleation**: A structure called the phagophore begins to form around the targeted cellular material.\n\n**Elongation**: The phagophore expands and wraps around the cargo, forming a double-membraned vesicle called an autophagosome.\n\n**Fusion**: The autophagosome fuses with a lysosome — the cell's recycling center — forming an autolysosome.\n\n**Degradation**: Lysosomal enzymes break down the contents into amino acids, fatty acids, and other basic building blocks that the cell can reuse.\n\nThis process is constantly occurring at low levels in all cells, but fasting, exercise, and certain compounds can significantly upregulate it. Research in model organisms has shown that enhanced autophagy is associated with increased lifespan and reduced incidence of age-related diseases.",
      },
      {
        id: "aging",
        title: "Autophagy and Aging: What Research Shows",
        readTime: "5 min",
        content:
          "The connection between autophagy and aging is one of the most exciting areas of longevity research:\n\n**Cellular Aging**: As we age, autophagy naturally declines. This leads to accumulation of damaged proteins and organelles, contributing to cellular dysfunction and aging.\n\n**Animal Studies**: Research in mice, worms, and flies has consistently shown that enhancing autophagy extends lifespan. Conversely, inhibiting autophagy accelerates aging.\n\n**Human Research**: While human longevity studies are harder to conduct, epidemiological data suggests that practices that enhance autophagy (caloric restriction, intermittent fasting, exercise) are associated with longer healthspan.\n\n**Disease Prevention**: Impaired autophagy has been linked to:\n• Alzheimer's and Parkinson's disease\n• Cancer development\n• Cardiovascular disease\n• Type 2 diabetes\n• Liver disease\n\n**The Promise**: While more research is needed, the evidence suggests that maintaining robust autophagy through lifestyle practices like fasting could be one of the most powerful anti-aging strategies available.",
      },
    ],
  },
  {
    id: "methods",
    title: "Fasting Methods Explained",
    icon: "⏱️",
    color: "#00E5A0",
    articles: [
      {
        id: "intermittent",
        title: "Intermittent Fasting (16:8, 14:10, 12:12)",
        readTime: "4 min",
        content:
          "Intermittent fasting (IF) involves cycling between periods of eating and fasting. The most popular protocols:\n\n**16:8**: Fast for 16 hours, eat within an 8-hour window. Example: Eat between 12 PM and 8 PM. This is the most popular and sustainable form of IF.\n\n**14:10**: A gentler approach with a 14-hour fast and 10-hour eating window. Great for beginners.\n\n**12:12**: The easiest entry point — 12 hours fasting, 12 hours eating. Simply avoiding late-night snacking often achieves this naturally.\n\nBenefits include improved insulin sensitivity, fat loss, mental clarity, and the beginning stages of autophagy (particularly with 16:8).\n\nFor most people, 16:8 provides the best balance of autophagy benefits and lifestyle sustainability.",
      },
      {
        id: "omad",
        title: "OMAD (One Meal A Day)",
        readTime: "3 min",
        content:
          "OMAD is an advanced form of intermittent fasting where you eat one large meal per day, essentially following a 23:1 or 22:2 protocol.\n\n**Benefits**:\n• Significant autophagy activation\n• Simplified meal planning\n• Strong fat burning\n• Growth hormone elevation\n\n**Challenges**:\n• Difficult to get adequate nutrition in one meal\n• Can lead to binge eating behaviors\n• May cause digestive discomfort from large meals\n• Not suitable for everyone\n\n**Tips**: Focus on nutrient-dense foods. Include protein, healthy fats, complex carbohydrates, and plenty of vegetables. Consider supplementing with a multivitamin.\n\nOMAD is best suited for intermediate to advanced fasters who have already adapted to longer fasting windows.",
      },
      {
        id: "extended",
        title: "Extended Fasting (24-48 hours)",
        readTime: "4 min",
        content:
          "Extended fasts beyond 24 hours provide more dramatic benefits but require more preparation and caution.\n\n**24-36 Hour Fasts**: Significantly boost autophagy. Usually done once per week. Manageable for most experienced fasters.\n\n**36-48 Hour Fasts**: Near-peak autophagy levels. Growth hormone can increase up to 500%. Strong anti-inflammatory effects.\n\n**Preparation**: Eat a low-carb, moderate-protein meal before starting. This eases the transition to fat burning. Stock up on electrolytes.\n\n**During the Fast**: Drink plenty of water with electrolytes. Black coffee and plain tea are generally considered acceptable. Light walking can help, but avoid intense exercise.\n\n**Breaking the Fast**: Start with bone broth or a small, easily digestible meal. Avoid large meals or high-carb foods immediately.\n\n⚠️ Always consult your doctor before attempting extended fasts, especially if you have any medical conditions.",
      },
    ],
  },
  {
    id: "safety",
    title: "Safety & Guidelines",
    icon: "🛡️",
    color: "#FF4757",
    articles: [
      {
        id: "who-should-not",
        title: "Who Should NOT Fast",
        readTime: "3 min",
        content:
          "Fasting is not appropriate for everyone. The following groups should NOT fast without explicit medical supervision:\n\n• **Children and teenagers** — Growing bodies need consistent nutrition\n• **Pregnant or breastfeeding women** — Nutritional needs are critical\n• **Elderly individuals** — Risk of muscle wasting and falls\n• **People with eating disorder history** — Fasting can trigger relapse\n• **Type 1 diabetics** — Risk of dangerous blood sugar fluctuations\n• **Type 2 diabetics on medication** — Requires medication adjustment by a doctor\n• **Those on blood pressure medications** — Can cause dangerous drops\n• **People taking medications that require food** — Some medications must be taken with meals\n• **Underweight individuals (BMI < 18.5)** — Risk of malnutrition\n• **Anyone recovering from surgery** — Body needs nutrients to heal\n\nWhen in doubt, always consult your healthcare provider before starting any fasting program.",
      },
      {
        id: "electrolytes",
        title: "Electrolytes: Why They Matter",
        readTime: "4 min",
        content:
          "Electrolytes are critical during fasting. As your body depletes glycogen, it releases water and electrolytes. Without replacement, you may experience:\n\n**Symptoms of electrolyte imbalance**:\n• Headaches\n• Dizziness and lightheadedness\n• Muscle cramps\n• Heart palpitations\n• Fatigue and weakness\n• Nausea\n\n**Key electrolytes to supplement**:\n• **Sodium**: 1/4 to 1/2 teaspoon of salt in water, 2-3 times daily\n• **Potassium**: Through salt substitutes (lite salt) or supplements\n• **Magnesium**: 200-400mg daily (glycinate or citrate forms)\n\n**How to supplement**: Add electrolytes to water throughout your fast. Many fasters use a simple mixture of salt, lite salt, and magnesium in water.\n\n⚠️ Over-supplementation can also be dangerous. Follow recommended dosages and listen to your body.",
      },
      {
        id: "breaking-fast",
        title: "How to Break a Fast Safely",
        readTime: "4 min",
        content:
          "How you break your fast is almost as important as the fast itself, especially for longer fasts.\n\n**After 12-16 hours**: You can generally eat normally. Consider starting with something light.\n\n**After 24 hours**: Start with a small meal. Good options: bone broth, scrambled eggs, avocado, or a small salad with olive oil.\n\n**After 36-48 hours**: Be very careful. Start with:\n1. Bone broth (30 minutes)\n2. Small portion of easily digestible food (soft vegetables, eggs)\n3. Wait 2 hours before eating a larger meal\n\n**After 48+ hours — REFEEDING PROTOCOL**:\n1. Day 1: Bone broth and clear soups only\n2. Day 2: Add soft foods (eggs, cooked vegetables, small amounts of fat)\n3. Day 3: Gradually introduce normal foods\n\n⚠️ **Refeeding Syndrome** is a serious and potentially fatal condition that can occur when eating too much too quickly after an extended fast. It causes dangerous shifts in electrolytes. Seek medical guidance for fasts over 48 hours.",
      },
      {
        id: "warning-signs",
        title: "Warning Signs: When to Stop",
        readTime: "2 min",
        content:
          "Stop your fast immediately and seek medical attention if you experience:\n\n🚨 **Emergency Signs**:\n• Chest pain or heart palpitations that don't resolve\n• Severe dizziness or fainting\n• Confusion or disorientation\n• Extreme weakness that impairs mobility\n• Vomiting that prevents hydration\n\n⚠️ **Warning Signs** (break your fast):\n• Persistent severe headache despite electrolytes\n• Heart rate consistently above 100 bpm at rest\n• Blood pressure drops causing visual changes\n• Severe muscle cramps despite supplementation\n• Signs of dehydration (dark urine, dry mouth, no urination for 12+ hours)\n\nRemember: Fasting should never be painful or dangerous. Mild hunger, slight irritability, and temporary low energy are normal. Anything beyond that warrants attention.",
      },
    ],
  },
  {
    id: "enhancers",
    title: "Autophagy Enhancers",
    icon: "🚀",
    color: "#00B4D8",
    articles: [
      {
        id: "exercise",
        title: "Exercise and Autophagy",
        readTime: "3 min",
        content:
          "Exercise is a powerful autophagy enhancer that works synergistically with fasting.\n\n**How it works**: Physical activity creates cellular stress that triggers autophagy, particularly in muscle tissue. Combined with fasting, the effect is amplified.\n\n**Best practices during fasting**:\n• Light to moderate exercise is generally safe and beneficial\n• Walking, yoga, and light cycling are ideal\n• Avoid intense exercise during extended fasts (24+ hours)\n• Stay extra hydrated when exercising while fasting\n\n**Research findings**: Studies show that exercise during fasting can increase autophagy by an additional 30-50% compared to fasting alone.\n\n**Timing**: The best time to exercise during a fast is in the final hours before breaking it, when autophagy is already elevated.",
      },
      {
        id: "sleep",
        title: "Sleep and Autophagy",
        readTime: "3 min",
        content:
          "Quality sleep is one of the most overlooked autophagy enhancers.\n\n**The connection**: Autophagy naturally peaks during deep sleep. The brain has its own cleaning system (the glymphatic system) that is most active during sleep.\n\n**Sleep tips for fasters**:\n• Aim for 7-9 hours per night\n• Maintain consistent sleep/wake times\n• Keep your bedroom cool and dark\n• Avoid screens 1 hour before bed\n• Don't eat within 3 hours of bedtime\n\n**The synergy**: Combining overnight fasting (dinner at 6 PM, breakfast at 10 AM) with good sleep hygiene maximizes the overlap between sleep-enhanced and fasting-enhanced autophagy.\n\n**Warning**: Disrupted sleep can actually impair autophagy. If fasting is interfering with your sleep quality, consider shortening your fasting window.",
      },
      {
        id: "foods",
        title: "Foods That May Boost Autophagy",
        readTime: "4 min",
        content:
          "While fasting is the primary trigger, certain foods and compounds may support autophagy when you're in your eating window:\n\n**Green Tea / EGCG**: Contains epigallocatechin gallate, which has been shown to induce autophagy in multiple studies.\n\n**Turmeric / Curcumin**: A potent activator of AMPK, the energy sensor that triggers autophagy.\n\n**Spermidine-rich foods**: Spermidine is one of the few compounds shown to mimic fasting's autophagy effects:\n• Aged cheese\n• Mushrooms\n• Wheat germ\n• Legumes\n• Soybeans\n• Peas\n\n**Resveratrol**: Found in red grapes, berries, and red wine (in moderation).\n\n**Coffee**: Research suggests that both caffeinated and decaffeinated coffee can trigger autophagy, making it a popular companion during fasting.\n\n**Olive oil (extra virgin)**: Contains oleocanthal, which may activate autophagy pathways.",
      },
    ],
  },
  {
    id: "tips",
    title: "Tips for Success",
    icon: "💡",
    color: "#FFB800",
    articles: [
      {
        id: "hunger",
        title: "How to Handle Hunger During Fasting",
        readTime: "3 min",
        content:
          "Hunger during fasting comes in waves — it doesn't continuously build. Understanding this is key to success.\n\n**The truth about hunger**: Ghrelin (the hunger hormone) is released on a schedule based on your normal eating patterns. It peaks and then drops. Most hunger waves last 15-20 minutes.\n\n**Strategies**:\n• **Stay busy**: Distraction is your best friend during hunger waves\n• **Drink water**: Often what feels like hunger is actually thirst\n• **Have black coffee or tea**: These can suppress appetite\n• **Go for a walk**: Movement often reduces hunger sensations\n• **Wait it out**: Remind yourself the wave will pass in 15-20 minutes\n• **Stay mentally engaged**: Work, read, or do puzzles\n\n**Retraining ghrelin**: After 1-2 weeks of consistent fasting, your hunger hormone schedule adjusts to match your new eating pattern. The first week is always the hardest.\n\n**Remember**: Mild hunger is normal and safe. Severe, persistent hunger that causes distress is a sign to break your fast.",
      },
      {
        id: "hydration",
        title: "Staying Hydrated: A Complete Guide",
        readTime: "3 min",
        content:
          "Proper hydration is critical during fasting. Here's your complete guide:\n\n**How much to drink**: Aim for 2-3 liters (8-12 glasses) of water per day during a fast. You may need more if you're active or in warm weather.\n\n**What you can drink**:\n✅ Water (plain or sparkling)\n✅ Black coffee (no sugar, no cream)\n✅ Plain tea (green, black, herbal)\n✅ Water with electrolytes\n✅ Water with lemon/lime (small amounts)\n\n**What breaks a fast**:\n❌ Any caloric drinks (juice, milk, smoothies)\n❌ Diet sodas (controversial — insulin response possible)\n❌ Coffee with cream or sugar\n❌ Bone broth (has calories, but some fasters allow it)\n\n**Signs of dehydration**:\n• Dark yellow urine\n• Dry mouth and lips\n• Headache\n• Dizziness\n• Reduced urination\n\n**Pro tip**: Keep a water bottle visible at all times during your fast. Set reminders if needed.",
      },
      {
        id: "routine",
        title: "Building a Sustainable Fasting Routine",
        readTime: "4 min",
        content:
          "The best fasting protocol is one you can maintain long-term. Here's how to build a sustainable routine:\n\n**Start small**: Begin with 12:12 for a week, then gradually extend to 14:10, then 16:8.\n\n**Be consistent**: Pick an eating window that works with your lifestyle and stick to it most days.\n\n**Plan your meals**: During your eating window, focus on nutrient-dense foods. Don't use fasting as an excuse to eat poorly.\n\n**Social flexibility**: It's okay to adjust your schedule for social events. One flexible day won't undo your progress.\n\n**Track your progress**: Use this app to log your fasts. Seeing your streak grow is motivating!\n\n**Listen to your body**: Some days will be harder than others. It's okay to shorten a fast if you're not feeling well.\n\n**Weekly rhythm**: Consider doing 16:8 on weekdays and relaxing on weekends, or alternating between 16:8 and 20:4.\n\n**The key insight**: Fasting should enhance your life, not dominate it. If it becomes a source of stress, reassess your approach.",
      },
    ],
  },
];

export default function Learn() {
  const [selectedArticle, setSelectedArticle] = useState<{ category: Category; article: Article } | null>(null);
  const [feedback, setFeedback] = useState<Record<string, "up" | "down">>({});

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white pb-24" data-testid="learn-screen">
      <div className="px-5 pt-6">
        <h1 className="text-2xl font-bold" data-testid="text-learn-title">Learn</h1>
        <p className="text-[#8A8FA8] text-sm mt-1">Fasting & Autophagy Education</p>
      </div>

      <div className="mx-5 mt-4 p-4 rounded-2xl bg-[#7B61FF]/10 border border-[#7B61FF]/30">
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-[#7B61FF] mt-0.5 flex-shrink-0" />
          <p className="text-xs text-[#8A8FA8]">
            📚 Educational content based on published research. This is not medical advice.
            Always consult a healthcare professional before starting any fasting regimen.
          </p>
        </div>
      </div>

      <div className="px-5 mt-6 space-y-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden">
            <div className="p-4 flex items-center gap-3" style={{ borderLeft: `3px solid ${cat.color}` }}>
              <span className="text-2xl">{cat.icon}</span>
              <h3 className="font-bold">{cat.title}</h3>
            </div>
            <div className="px-4 pb-3 space-y-1">
              {cat.articles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => setSelectedArticle({ category: cat, article })}
                  className="w-full flex items-center justify-between py-3 border-t border-[#1C2237]"
                  data-testid={`button-article-${article.id}`}
                >
                  <div className="text-left">
                    <p className="text-sm font-medium">{article.title}</p>
                    <p className="text-xs text-[#4A5073]">{article.readTime} read</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#4A5073]" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedArticle && (
        <div className="fixed inset-0 bg-[#0A0E1A] z-50 overflow-y-auto">
          <div className="px-5 pt-6 pb-24">
            <button
              onClick={() => setSelectedArticle(null)}
              className="flex items-center gap-2 text-[#8A8FA8] mb-4"
              data-testid="button-back-from-article"
            >
              <X className="w-5 h-5" />
              <span className="text-sm">Close</span>
            </button>

            <div
              className="h-2 rounded-full mb-6"
              style={{ backgroundColor: selectedArticle.category.color }}
            />

            <h1 className="text-2xl font-bold mb-2">{selectedArticle.article.title}</h1>
            <p className="text-sm text-[#4A5073] mb-6">{selectedArticle.article.readTime} read</p>

            <div className="space-y-4">
              {selectedArticle.article.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-sm text-[#8A8FA8] leading-relaxed whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-[#131829] border border-[#1C2237]">
              <p className="text-sm text-[#4A5073] text-center mb-3">Was this helpful?</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() =>
                    setFeedback((prev) => ({
                      ...prev,
                      [selectedArticle.article.id]: "up",
                    }))
                  }
                  className={`p-3 rounded-xl ${
                    feedback[selectedArticle.article.id] === "up"
                      ? "bg-[#00E5A0]/20 text-[#00E5A0]"
                      : "bg-[#1C2237] text-[#4A5073]"
                  }`}
                  data-testid="button-thumbs-up"
                >
                  <ThumbsUp className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setFeedback((prev) => ({
                      ...prev,
                      [selectedArticle.article.id]: "down",
                    }))
                  }
                  className={`p-3 rounded-xl ${
                    feedback[selectedArticle.article.id] === "down"
                      ? "bg-[#FF4757]/20 text-[#FF4757]"
                      : "bg-[#1C2237] text-[#4A5073]"
                  }`}
                  data-testid="button-thumbs-down"
                >
                  <ThumbsDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
