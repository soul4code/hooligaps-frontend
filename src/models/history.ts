export interface IHistory {
  id: string;
  date: string;
  first_name: string;
  last_name: string;
  count: number;
}

export interface IHistoryCreate {
  date: string;
  first_name: string;
  last_name: string;
}
