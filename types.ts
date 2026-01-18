export interface Ministry {
  id: string;
  title: string;
  description: string;
  image: string;
  leader: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  videoUrl?: string; // Placeholder for embedded video
  thumbnail: string;
  content: string; // The text content of the sermon
}

export interface NavItem {
  label: string;
  path: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}