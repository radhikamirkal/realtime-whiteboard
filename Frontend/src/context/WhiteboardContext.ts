import {
  createContext
} from 'react';

export interface WhiteboardContextType {

  brushColor: string;

  setBrushColor: (
    color: string
  ) => void;

  brushSize: number;

  setBrushSize: (
    size: number
  ) => void;
}

export const WhiteboardContext =
  createContext<
    WhiteboardContextType | null
  >(null);