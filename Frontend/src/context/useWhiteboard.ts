import {
  useContext
} from 'react';

import {
  WhiteboardContext
} from './WhiteboardContext';

export function useWhiteboard() {

  const context =
    useContext(WhiteboardContext);

  if (!context) {

    throw new Error(
      'useWhiteboard must be used inside WhiteboardProvider'
    );
  }

  return context;
}