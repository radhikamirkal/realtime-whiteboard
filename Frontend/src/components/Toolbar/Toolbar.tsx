import {
  FaUndo,
  FaRedo,
  FaTrash,
  FaDownload
} from 'react-icons/fa';

import { useWhiteboard }
  from '../../context/useWhiteboard'

interface Props {
  undo: () => void;
  redo: () => void;
  clearCanvas: () => void;
  downloadImage: () => void;
  downloadPDF: () => void;
}

function Toolbar({
  undo,
  redo,
  clearCanvas,
  downloadImage,
  downloadPDF
}: Props) {
  const {
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize
  } = useWhiteboard();

  return (
    <div
      className="
        bg-white
        border-end
        p-3
        d-flex
        flex-column
        gap-3
        shadow-sm
      "
      style={{
        width: '90px'
      }}
    >
      <div>
        <label className="small fw-bold">
          Color
        </label>

        <input
          type="color"
          className="form-control form-control-color"
          value={brushColor}
          onChange={(e) =>
            setBrushColor(e.target.value)
          }
        />
      </div>

      <div>
        <label className="small fw-bold">
          Size
        </label>

        <input
          type="range"
          min="1"
          max="20"
          className="form-range"
          value={brushSize}
          onChange={(e) =>
            setBrushSize(Number(e.target.value))
          }
        />
      </div>

      <button
        className="btn btn-light border"
        onClick={undo}
      >
        <FaUndo />
      </button>

      <button
        className="btn btn-light border"
        onClick={redo}
      >
        <FaRedo />
      </button>

      <button
        className="btn btn-light border"
        onClick={clearCanvas}
      >
        <FaTrash />
      </button>

      <button
        className="btn btn-light border"
        onClick={downloadImage}
      >
        <FaDownload />
      </button>
      <button
  className="btn btn-light border"
  onClick={downloadPDF}
>
  PDF
</button>
    </div>
  );
}

export default Toolbar;