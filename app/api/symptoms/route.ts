import { NextResponse } from "next/server";

const rules = [
  { keywords: ["headache", "fever", "cough", "sore throat"], condition: "Viral Infection or Flu", urgency: "Normal" },
  { keywords: ["chest pain", "shortness of breath", "dizziness"], condition: "Heart Related Issue", urgency: "Emergency" },
  { keywords: ["stomach pain", "nausea", "vomiting", "diarrhea"], condition: "Gastroenteritis", urgency: "Normal" },
  { keywords: ["rash", "itching", "swelling"], condition: "Allergic Reaction", urgency: "High" },
  { keywords: ["joint pain", "fatigue", "muscle ache"], condition: "Inflammatory Condition", urgency: "Normal" }
];

export async function POST(req: Request) {
  try {
    const { symptoms } = await req.json();
    if (!symptoms || typeof symptoms !== "string") {
      return NextResponse.json({ error: "Please describe your symptoms" }, { status: 400 });
    }

    const words = symptoms.toLowerCase();
    
    let bestMatch = { condition: "Unknown Condition", urgency: "Normal", matches: 0 };

    for (const rule of rules) {
      const matchCount = rule.keywords.filter(keyword => words.includes(keyword)).length;
      if (matchCount > bestMatch.matches) {
        bestMatch = { condition: rule.condition, urgency: rule.urgency, matches: matchCount };
      }
    }

    if (bestMatch.matches === 0) {
      return NextResponse.json({
        condition: "General Consult Required",
        urgency: "Normal",
        message: "We couldn't precisely identify the condition. Please book a general consultation."
      });
    }

    let message = "We recommend booking a consultation soon.";
    if (bestMatch.urgency === "Emergency") {
      message = "URGENT: Your symptoms may indicate an emergency. Please visit the nearest hospital or call emergency services immediately.";
    }

    return NextResponse.json({
      condition: bestMatch.condition,
      urgency: bestMatch.urgency,
      message,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
