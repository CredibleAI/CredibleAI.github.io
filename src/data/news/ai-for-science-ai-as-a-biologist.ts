import { Article } from "@/types/article";

export const aiForScienceAiAsABiologist: Article = {
  id: "ai-for-science-ai-as-a-biologist",
  title: "AI for Science: AI as a Biologist",
  subtitle: "nov 20, 2026",
  description:
    "On 20 November, Tomasz Danel of the Jagiellonian University and insitro and Łukasz Kozłowski of the University of Warsaw led AI as a Biologist, a session in the AI for Science series at the Centre for Credible AI.",
  heroImage: {
    src: "/images/news/ai-for-science-biologist-poster.jpg",
    alt: "AI for Science poster: AI as a Biologist, 20 November, Rektorska 4, with Tomasz Danel and Łukasz Kozłowski",
  },
  author: "CCAI Team",
  category: "Announcements",
  tags: ["AI for Science", "biology", "computational biology", "drug discovery"],
  publishedDate: "2026-11-20",
  kind: "announcement",
  content: [
    {
      id: "intro",
      type: "paragraph",
      text: "On 20 November 2026, the Centre for Credible AI hosted AI as a Biologist, a session in the AI for Science series, in room 5.04 at Rektorska 4 in Warsaw. The session was led by Tomasz Danel and Łukasz Kozłowski, two researchers who work where machine learning meets the life sciences.",
    },
    {
      id: "series",
      type: "paragraph",
      text: "In May, the series hosted [AI as a Mathematician](/news/ai-for-science-ai-as-a-mathematician), which looked at formal proofs and the role of AI systems in mathematical practice. This session turned the series towards biology.",
    },
    {
      id: "speakers-heading",
      type: "heading",
      level: 2,
      text: "The Speakers",
    },
    {
      id: "danel",
      type: "paragraph",
      text: "Tomasz Danel holds a PhD in machine learning from the Jagiellonian University, is a member of GMUM, the Group of Machine Learning Research, and is affiliated with insitro. He develops machine learning models for molecular design and is the principal investigator of ViScrA, an AI-based virtual screening assistant funded by the National Centre for Research and Development. His publications include the Molecule Attention Transformer and Spatial Graph Convolutional Networks, both co-authored with our own Jacek Tabor.",
    },
    {
      id: "kozlowski",
      type: "paragraph",
      text: "Łukasz Kozłowski works in computational biology at the Institute of Informatics of the University of Warsaw, with research in proteomics, structural bioinformatics and machine learning. He holds a PhD in biochemistry and a habilitation in biological sciences on predicting the isoelectric points of proteins, peptides and amino acids, and he developed IPC, the Isoelectric Point Calculator.",
    },
    {
      id: "closing",
      type: "paragraph",
      text: "Our thanks to Tomasz Danel and Łukasz Kozłowski for leading the session, and to everyone who joined us at Rektorska 4.",
    },
  ],
};
