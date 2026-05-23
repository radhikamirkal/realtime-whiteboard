import {
  useState
} from 'react';

import type {
  ReactNode
} from 'react';

import {
  WhiteboardContext
} from './WhiteboardContext';

interface Props {
  children: ReactNode;
}

export function WhiteboardProvider({
  children
}: Props) {

  const [
    brushColor,
    setBrushColor
  ] = useState('#000000');

  const [
    brushSize,
    setBrushSize
  ] = useState(3);

  return (
    <WhiteboardContext.Provider
      value={{
        brushColor,
        setBrushColor,
        brushSize,
        setBrushSize
      }}
    >
      {children}
    </WhiteboardContext.Provider>
  );
}