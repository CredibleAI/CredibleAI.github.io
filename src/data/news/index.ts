import { Article } from "@/types/article";
import { grandOpeningCcai } from "./grand-opening-ccai";
import { neurips2025CcaiResearchers } from "./neurips-2025-ccai-researchers";
import { iclr2026CcaiHcaiCollaboration } from "./iclr-2026-ccai-hcai-collaboration";
import { auditingLungCancerRiskPredictionSnap } from "./auditing-lung-cancer-risk-prediction-snap";
import { ricaFellowships2026 } from "./rica-fellowships-2026";
import { aiForScienceAiAsAMathematician } from "./ai-for-science-ai-as-a-mathematician";
import { icml2026CcaiSeoul } from "./icml-2026-ccai-seoul";
import { economicForumKarpacz2026 } from "./economic-forum-karpacz-2026";
import { emnlp2026CcaiBudapest } from "./emnlp-2026-ccai-budapest";
import { aiForScienceAiAsABiologist } from "./ai-for-science-ai-as-a-biologist";

const allNews: Article[] = [
  aiForScienceAiAsABiologist,
  emnlp2026CcaiBudapest,
  economicForumKarpacz2026,
  icml2026CcaiSeoul,
  aiForScienceAiAsAMathematician,
  ricaFellowships2026,
  auditingLungCancerRiskPredictionSnap,
  iclr2026CcaiHcaiCollaboration,
  neurips2025CcaiResearchers,
  grandOpeningCcai,
];

/**
 * Sorted newest first by `publishedDate`, so adding an article anywhere in the
 * array above puts it in the right place. Entries without a date fall to the
 * end rather than silently jumping to the top.
 */
export const news: Article[] = [...allNews].sort((a, b) =>
  (b.publishedDate ?? "").localeCompare(a.publishedDate ?? ""),
);

/** Every category present in the data, for the filter chips. */
export const newsCategories: string[] = Array.from(
  new Set(news.map((article) => article.category).filter(Boolean) as string[]),
).sort();

export function getNewsById(id: string): Article | undefined {
  return news.find((article) => article.id === id);
}

export {
  grandOpeningCcai,
  neurips2025CcaiResearchers,
  iclr2026CcaiHcaiCollaboration,
  auditingLungCancerRiskPredictionSnap,
  ricaFellowships2026,
  aiForScienceAiAsAMathematician,
  icml2026CcaiSeoul,
  economicForumKarpacz2026,
  emnlp2026CcaiBudapest,
  aiForScienceAiAsABiologist,
};
