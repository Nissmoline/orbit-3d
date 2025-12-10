export interface CarouselItemData {
  id: string;
  title: string;
  description: string;
  imageKeyword: string;
  accentColor: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface CarouselConfig {
  radius: number;
  itemWidth: number;
  itemHeight: number;
}