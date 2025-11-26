export interface RoyaltyCategory {
  name: string;
  activities: Royalty[];
}

export interface Royalty {
  costPerUnit: number;
  usage: string;
  unit: string;
}
