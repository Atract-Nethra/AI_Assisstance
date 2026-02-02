const functions = require("firebase-functions");
const admin = require("firebase-admin");
const fetch = require("node-fetch");

admin.initializeApp();
const db = admin.firestore();

/**
 * STEP 7.1 — AI Resume vs JD Matching
 */
exports.analyzeResumeWithJD = functions.https.onCall(async (data) => {
  const { resumeText, jdText, candidateId } = data;

  const prompt = `
You are a recruitment AI.
Compare the following resume with the job description.
Return:
- Match score (0-100)
- Eligibility: Eligible / Not Eligible
- Short reason (2 lines)

Job Description:
${jdText}

Resume:
${resumeText}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const result = await response.json();
  const outputText =
    result.candidates?.[0]?.content?.parts?.[0]?.text || "";

  // Simple score extraction (safe demo logic)
  const scoreMatch = outputText.match(/(\d{1,3})/);
  const score = scoreMatch ? Number(scoreMatch[1]) : 0;

  const eligibility = score >= 60 ? "Eligible" : "Not Eligible";

  await db.collection("candidates").doc(candidateId).update({
    matchScore: score,
    eligibility,
    aiSummary: outputText,
    status:
      eligibility === "Eligible"
        ? "eligible_for_interview"
        : "rejected",
    analyzedAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  return { success: true };
});

/**
 * STEP 7.2 — AUTO FOLLOW-UP ENGINE (Runs daily)
 */
exports.autoFollowUpEngine = functions.pubsub
  .schedule("every 24 hours")
  .onRun(async () => {
    const snapshot = await db
      .collection("candidates")
      .where("status", "==", "eligible_for_interview")
      .get();

    snapshot.forEach(async (doc) => {
      await doc.ref.update({
        lastReminderAt:
          admin.firestore.FieldValue.serverTimestamp(),
      });
    });

    return null;
  });
