export const panelTopics = ["roof", "quarter", "tailgate", "sills", "metal", "underbody"] as const;
export type PanelTopic = (typeof panelTopics)[number];
export type PanelText = {
  name: string;
  lead: string;
  repair: string;
  finish: string;
  question: string;
  answer: string;
};
export type PanelLocaleCopy = {
  topics: Record<"roof" | "quarter" | "tailgate" | "sills", PanelText>;
  names: readonly [string, string];
  inspection: string;
  replacementQuestion: string;
  replacement: string;
  costQuestion: string;
  photosQuestion: string;
  photos: string;
  protectionQuestion: string;
  protection: string;
};
