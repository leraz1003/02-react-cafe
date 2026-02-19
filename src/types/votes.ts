export type VoteType = "good" | "neutral" | "bad";

export interface Vote {
  good: number;
  neutral: number;
  bad: number;
}
