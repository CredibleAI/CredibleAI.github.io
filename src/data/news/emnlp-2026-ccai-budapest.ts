import { Article } from "@/types/article";

export const emnlp2026CcaiBudapest: Article = {
  id: "emnlp-2026-ccai-budapest",
  title: "CCAI Paper on Prompt Echoing Presented at EMNLP 2026 in Budapest",
  subtitle: "oct 29, 2026",
  description:
    "Jan Piotrowski from the Centre for Credible AI took part in the Conference on Empirical Methods in Natural Language Processing (EMNLP 2026), held in Budapest, Hungary, where he presented a paper on prompt echoing in small instruct language models.",
  heroImage: {
    src: "/images/news/emnlp-2026-hero.jpg",
    alt: "Jan Piotrowski presenting the prompt echoing poster at EMNLP 2026 in Budapest",
  },
  author: "CCAI Team",
  category: "Announcements",
  tags: ["EMNLP", "conference", "Budapest", "NLP", "mechanistic interpretability"],
  publishedDate: "2026-10-29",
  kind: "announcement",
  venue: "EMNLP 2026",
  paperUrl: "https://arxiv.org/abs/2609.15045",
  content: [
    {
      id: "intro",
      type: "paragraph",
      text: "We are pleased to share that Jan Piotrowski from the Centre for Credible AI took part in the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP 2026), held at Hungexpo in Budapest, Hungary, from October 24 to 29, 2026.",
    },
    {
      id: "context",
      type: "paragraph",
      text: "EMNLP is one of the leading international conferences in natural language processing, bringing together researchers from academia and industry. Jan presented a paper during a poster session.",
    },
    {
      id: "paper-heading",
      type: "heading",
      level: 2,
      text: "Mirror, Mirror on the Wall: Prompt Echoing in Instruct Language Models",
    },
    {
      id: "paper-content",
      type: "paragraph",
      text: "The paper, co-authored with Inez Okulska, Bartosz Naskręcki and Tomasz Steifer, studies prompt echoing, a failure mode in which an instruct language model starts its response by copying the prompt instead of answering it. Looking at small models from five families, the authors ask whether echoing comes from memorized training data or from the models' internal copying mechanisms, and their results point mainly to the latter.",
    },
    {
      id: "paper-link",
      type: "paragraph",
      text: "Paper: https://arxiv.org/abs/2609.15045",
    },
  ],
  gallery: [
    {
      id: "emnlp-2026-1",
      thumbnailSrc: "/images/news/emnlp-2026-1.jpg",
      fullSrc: "/images/news/emnlp-2026-1.jpg",
      alt: "Jan Piotrowski presenting the prompt echoing poster at EMNLP 2026",
    },
    {
      id: "emnlp-2026-2",
      thumbnailSrc: "/images/news/emnlp-2026-2.jpg",
      fullSrc: "/images/news/emnlp-2026-2.jpg",
      alt: "The EMNLP 2026 welcome banner in front of the Hungexpo building in Budapest",
    },
    {
      id: "emnlp-2026-3",
      thumbnailSrc: "/images/news/emnlp-2026-3.jpg",
      fullSrc: "/images/news/emnlp-2026-3.jpg",
      alt: "The EMNLP 2026 entrance graphics at Hungexpo in Budapest",
    },
  ],
};
