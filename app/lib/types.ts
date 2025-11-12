export type Condition = 'PR'|'G'|'VG'|'F'|'VF'|'NM'|'NM/M';
export interface CollectionItem {
  id: string;               
  name: string;
  issue_number: number;
  publisher: string;
  year: number;
  condition: Condition;
  value?: number;
  for_trade: boolean;
  cover: string;
  need: boolean;
  cover_variant: string;
}