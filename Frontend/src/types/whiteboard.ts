export interface DrawEventData {
  roomId: string;
  path: object;
}

export interface CursorPosition {
  x: number;
  y: number;
  userId: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  message: string;
}