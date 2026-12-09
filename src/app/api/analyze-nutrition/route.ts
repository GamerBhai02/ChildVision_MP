import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GrowthRecord } from "@/lib/growth";
import { MealRecord, EyelidRecord } from "@/lib/nutrition";

export async function POST(request: Request) {
  try {
    const { name, sex, ageMonths, growthRecords, mealRecords, eyelidRecords } = await request.json() as {
      name: string;
      sex: string;
      ageMonths: number;
      growthRecords: GrowthRecord[];
      mealRecords: MealRecord[];
      eyelidRecords: EyelidRecord[];
    };

    if (!mealRecords || mealRecords.length === 0) {
      return NextResponse.json(
        { error: "No meal records provided for analysis." },
        { status: 400 }
      );
    }

    const latestMeal = mealRecords[mealRecords.length - 1];
    const latestGrowth = growthRecords && growthRecords.length > 0 
      ? [...growthRecords].sort((a, b) => new Date(a.dateOfMeasurement).getTime() - new Date(b.dateOfMeasurement).getTime())[growthRecords.length - 1] 
      : null;
    const latestEyelid = eyelidRecords && eyelidRecords.length > 0
      ? [...eyelidRecords].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[eyelidRecords.length - 1]
      : null;

    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      console.warn("GEMINI_API_KEY not configured. Executing simulated nutrition engine.");
      const fallback = generateFallbackNutritionAnalysis(name, sex, ageMonths, latestGrowth, latestMeal, latestEyelid);
      return NextResponse.json(fallback);
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3,
        maxOutputTokens: 1200
      }
    });

    // Format historical inputs for context
    const dietHistoryText = mealRecords
      .slice(-5) // last 5 days of meals
      .map((m) => `- Date: ${new Date(m.date).toLocaleDateString()}, Diversity Score: ${m.diversityScore}/8, Food Groups: [${m.foodGroups.join(", ")}], Description: ${m.description}`)
      .join("\n");

    const growthSummary = latestGrowth
      ? `Height Z-score: ${latestGrowth.zScores.hfa.toFixed(2)} (${latestGrowth.classifications.hfa.label}), Weight Z-score: ${latestGrowth.zScores.wfa.toFixed(2)} (${latestGrowth.classifications.wfa.label}), BMI Z-score: ${latestGrowth.zScores.bfa.toFixed(2)} (${latestGrowth.classifications.bfa.label})`
      : "No physical growth records logged yet.";

    const pallorSummary = latestEyelid
      ? `Eyelid Conjunctiva: ${latestEyelid.classification} (Confidence: ${(latestEyelid.confidence * 100).toFixed(0)}%)`
      : "No eyelid scans logged yet.";

    const prompt = `You are a specialist AI Pediatric Nutritionist and Clinical Dietitian. Evaluate the child's longitudinal profile and cross-reference physical growth metrics with dietary diversity and visual anemia indicators.

Child Profile:
- Name: ${name}
- Biological Sex: ${sex}
- Current Age: ${ageMonths} months

Latest Physical Growth Metrics (Module 1):
${growthSummary}

Visual Conjunctiva Skin Pallor Scan (Module 2):
${pallorSummary}

Dietary Logs (WHO standards - last 5 logged days):
${dietHistoryText}

Standard Reference Guidelines (WHO):
- Children 6-23 months must achieve Minimum Dietary Diversity (MDD) of at least 5 out of 8 food groups.
- The 8 WHO food groups are: 1. Breastmilk, 2. Grains/roots/tubers, 3. Legumes/nuts/seeds, 4. Dairy products, 5. Flesh foods (meat/fish/poultry), 6. Eggs, 7. Vitamin A-rich fruits/vegetables, 8. Other fruits/vegetables.

Instructions:
1. Assess the child's dietary diversity. If the diversity score is low (fewer than 5 groups), identify missing food groups.
2. Cross-reference growth status and dietary logs:
   - If weight/BMI Z-scores are poor (<-2) and caloric/protein intake is low, flag a combined risk of Wasting / Underweight.
3. Cross-reference pallor status and dietary logs:
   - If the eyelid scan indicates "Pale_Conjuctiva" (or similar pale tags) and iron-rich foods (flesh foods, green leafy vegetables, legumes) are absent, highlight a high risk of Iron-Deficiency Anemia.
4. Draft pediatrician-level guidelines in a warm, encouraging tone.
5. Provide 2-3 child-friendly recipes featuring ingredients targeted to resolve their specific deficiencies (e.g. iron-dense meals for pallor, energy-dense purees/meals for poor weight gain).
6. Output your response strictly as a JSON object matching this schema:
{
  "summary": "A concise paragraph (3-4 sentences) evaluating dietary diversity, linking physical stunting/wasting trends (if any) to calorie intake, and verifying if visual skin pallor matches low iron intake. Include alerts if critical correlations exist.",
  "status": "One of: 'Healthy Diet', 'Monitor Deficiencies', 'Malnutrition Warning' (Warning if stunting/wasting is present, or if severe anemia/pallor is flagged with low dietary diversity)",
  "recommendations": [
    "A food group suggestion based on the missing WHO categories",
    "An action concerning iron intake or vitamin supplements if eyelid pallor is detected",
    "A lifestyle or pediatric checkup reminder"
  ],
  "recipes": [
    {
      "name": "Recipe Title",
      "ingredients": "Comma separated ingredients list",
      "instructions": "Brief step-by-step cooking instructions"
    }
  ]
}

Ensure the response is valid JSON and contains only the requested fields.`;

    try {
      const result = await model.generateContent(prompt);
      const textResponse = result.response.text();
      const parsed = JSON.parse(textResponse);

      return NextResponse.json({
        summary: parsed.summary,
        status: parsed.status,
        recommendations: parsed.recommendations,
        recipes: parsed.recipes,
        timestamp: new Date().toISOString(),
        model: "gemini-2.0-flash"
      });
    } catch (aiError) {
      console.warn("Gemini 2.0 Flash nutrition failed, using clinical fallback:", aiError);
      const fallback = generateFallbackNutritionAnalysis(name, sex, ageMonths, latestGrowth, latestMeal, latestEyelid);
      return NextResponse.json(fallback);
    }

  } catch (error) {
    console.error("AI Nutrition Coach API error:", error);
    return NextResponse.json(
      { error: "AI Engine failed to parse nutritional data." },
      { status: 500 }
    );
  }
}

// Fallback nutrition analyzer when Gemini key is missing
function generateFallbackNutritionAnalysis(
  name: string,
  sex: string,
  ageMonths: number,
  latestGrowth: GrowthRecord | null,
  latestMeal: MealRecord,
  latestEyelid: EyelidRecord | null
) {
  const isPale = latestEyelid?.classification === "Pale_Conjuctiva";
  const lowDiversity = latestMeal.diversityScore < 5;
  const isWastedOrUnderweight = latestGrowth 
    ? latestGrowth.zScores.wfa < -2 || latestGrowth.zScores.bfa < -2 
    : false;

  let status = "Healthy Diet";
  let summary = "";
  const recommendations: string[] = [];
  const recipes: { name: string; ingredients: string; instructions: string }[] = [];

  // Malnutrition Alert Trigger: Poor growth + low diet diversity
  if (isWastedOrUnderweight && lowDiversity) {
    status = "Malnutrition Warning";
    summary = `CRITICAL ALERT: ${name}'s physical measurements indicate wasting/underweight (Weight Z: ${latestGrowth?.zScores.wfa.toFixed(1)}), while daily meal logs reveal a lack of dietary diversity (${latestMeal.diversityScore}/8 groups). This correlation indicates a high risk of calorie/protein malnutrition. Immediate pediatric consultation is advised.`;
  }
  // Anemia Alert Trigger: Pale conjunctiva + low iron groups
  else if (isPale && !latestMeal.foodGroups.includes("Flesh foods (meat/fish/poultry)") && !latestMeal.foodGroups.includes("Eggs")) {
    status = "Malnutrition Warning";
    summary = `CLINICAL ALERT: Visual eyelid scanner detected Pale Conjunctiva (Anemia Risk: ${(latestEyelid?.confidence ?? 0 * 100).toFixed(0)}% confidence), and meal logs show a lack of iron-rich animal proteins or eggs. This combined signal suggests potential iron-deficiency anemia. A pediatrician check and blood test is recommended.`;
  }
  else if (lowDiversity || isPale) {
    status = "Monitor Deficiencies";
    summary = `Dietary monitoring recommended. ${name}'s daily food groups count is ${latestMeal.diversityScore}/8 (WHO standard is ≥5). ${isPale ? "Visual indicators show mild skin pallor (Pale Conjunctiva), suggesting a need to increase iron-rich vegetables." : "Visual skin pallor is normal, but dietary diversity should be boosted to cover all essential micronutrient groups."}`;
  }
  else {
    status = "Healthy Diet";
    summary = `Excellent nutritional balance! ${name} is receiving a highly diverse diet (${latestMeal.diversityScore}/8 WHO food groups), which matches normal visual conjunctiva skin tones. Their caloric and protein intake is fully supporting stable growth velocities.`;
  }

  // Recommendations mapping
  if (lowDiversity) {
    recommendations.push(`Introduce food groups missing from today's checklist (currently: ${latestMeal.diversityScore}/8). Aim for at least 5 out of 8 categories daily.`);
  } else {
    recommendations.push("Continue incorporating varied vegetable colors and proteins to maintain dietary diversity above the WHO threshold.");
  }

  if (isPale) {
    recommendations.push("Prioritize iron-rich ingredients such as minced liver, red meat, lentils, beans, and spinach. Pair them with Vitamin C (citrus, tomatoes) to enhance iron absorption.");
  } else {
    recommendations.push("Ensure adequate iron intake through routine food choices to prevent future drop in hemoglobin levels.");
  }

  recommendations.push("Include fortified infant cereals or consult your pediatrician about iron and Vitamin D drops suitable for toddlers.");

  // Tailored recipes
  if (isPale || isWastedOrUnderweight) {
    recipes.push({
      name: "Iron-Rich Spinach & Egg Scramble",
      ingredients: "1 cup finely chopped fresh spinach, 1 egg, 1 tsp butter, 1 tbsp breastmilk or whole milk, pinch of iron-fortified salt.",
      instructions: "Melt butter in a small pan. Add spinach and cook until wilted. Whisk the egg with milk, pour into pan, and scramble gently until fully cooked and soft. Mash with a fork before serving."
    });
    recipes.push({
      name: "Double-Calorie Lentil & Avocado Puree",
      ingredients: "1/2 cup cooked red lentils, 1/4 ripe avocado, 1 tsp olive oil, pinch of cumin.",
      instructions: "Mash the warm lentils with avocado and olive oil until smooth. Add a dash of cumin for flavor. This is rich in healthy fats, iron, and proteins, ideal for weight restoration."
    });
  } else {
    recipes.push({
      name: "WHO Diversity Mash",
      ingredients: "1/4 cup cooked sweet potato, 1/4 cup boiled chicken mince, 2 florets steamed broccoli, 1 tsp coconut oil.",
      instructions: "Combine all ingredients and mash thoroughly. This provides grains/tubers, flesh foods, and vitamin-A rich vegetables, securing a high diversity rating in a single meal."
    });
    recipes.push({
      name: "Toddler Fruit & Yogurt Bowl",
      ingredients: "1/2 cup whole milk plain yogurt, 1/4 cup mashed banana, 2 chopped strawberries.",
      instructions: "Whisk the yogurt until smooth, fold in the mashed banana, and garnish with strawberry bits. High in calcium, dairy proteins, and vitamin C."
    });
  }

  return {
    summary,
    status,
    recommendations,
    recipes,
    timestamp: new Date().toISOString(),
    model: "Simulated Nutrition Engine (Fallback)"
  };
}
