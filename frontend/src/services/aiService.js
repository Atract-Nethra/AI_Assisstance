import { getFunctions, httpsCallable } from "firebase/functions";
import { app } from "../firebase";

const functions = getFunctions(app);

export const analyzeResume = async ({
  resumeText,
  jdText,
  candidateId,
}) => {
  const analyze = httpsCallable(
    functions,
    "analyzeResumeWithJD"
  );

  return await analyze({
    resumeText,
    jdText,
    candidateId,
  });
};
