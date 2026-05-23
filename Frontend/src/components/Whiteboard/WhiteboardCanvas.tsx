import {
  useEffect,
  useRef,
  useState
} from 'react';

import { fabric }
  from 'fabric';

import { socket }
  from '../../services/socket';

import jsPDF
  from 'jspdf';

import type {
  DrawEventData,
  CursorPosition,
  ChatMessage
} from '../../types/whiteboard';

import {
  useWhiteboard
} from '../../context/useWhiteboard';

import Toolbar
  from '../Toolbar/Toolbar';

import Cursor
  from '../Cursor/Cursor';

import ChatPanel
  from '../Chat/ChatPanel';

import {
  saveSession,
  loadSession
} from '../../api/sessionApi';

import {
  toast
} from 'react-toastify';

import UsersPanel
  from '../userPanel/UsersPanel';

interface Props {
  roomId: string;
}

function WhiteboardCanvas({
  roomId
}: Props) {

  const canvasRef =
    useRef<HTMLCanvasElement | null>(null);

  const fabricCanvasRef =
    useRef<fabric.Canvas | null>(null);

  const undoStack =
    useRef<string[]>([]);

  const redoStack =
    useRef<string[]>([]);

  const {
    brushColor,
    brushSize
  } = useWhiteboard();

  const [
    cursors,
    setCursors
  ] = useState<CursorPosition[]>([]);

  const [
    messages,
    setMessages
  ] = useState<ChatMessage[]>([]);
  const [
  users,
  setUsers
] = useState<string[]>([]);

  function generateUserId() {
  return crypto
    .randomUUID()
    .slice(0, 5);
}
  const userId =
        useRef(generateUserId());
    

  function saveCanvasState() {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    const json =
      JSON.stringify(canvas);

    undoStack.current.push(json);

    if (undoStack.current.length > 50) {
      undoStack.current.shift();
    }
  }

  function undo() {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    if (undoStack.current.length <= 1) {
      return;
    }

    const currentState =
      undoStack.current.pop();

    if (currentState) {
      redoStack.current.push(currentState);
    }

    const previousState =
      undoStack.current[
        undoStack.current.length - 1
      ];

    canvas.loadFromJSON(
      previousState,
      () => {
        canvas.renderAll();
      }
    );
  }

  function redo() {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    const redoState =
      redoStack.current.pop();

    if (!redoState) return;

    undoStack.current.push(redoState);

    canvas.loadFromJSON(
      redoState,
      () => {
        canvas.renderAll();
      }
    );
  }

  function clearCanvas() {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    canvas.clear();

    canvas.backgroundColor =
      '#ffffff';

    canvas.renderAll();

    saveCanvasState();
  }

  function downloadImage() {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    const image =
      canvas.toDataURL({
        format: 'png'
      });

    const link =
      document.createElement('a');

    link.href = image;

    link.download =
      'whiteboard.png';

    link.click();
  }

  function downloadPDF() {

  const canvas =
    fabricCanvasRef.current;

  if (!canvas) return;

  const image =
    canvas.toDataURL({
      format: 'png'
    });

  const pdf =
    new jsPDF();

  pdf.addImage(
    image,
    'PNG',
    0,
    0,
    210,
    120
  );

  pdf.save(
    'whiteboard.pdf'
  );
}

  function sendMessage(
    message: string
  ) {

    const chatMessage: ChatMessage = {
      id: crypto.randomUUID(),
      user: userId.current,
      message
    };

    socket.emit(
      'chat-message',
      {
        roomId,
        ...chatMessage
      }
    );
  }

  useEffect(() => {

    if (!canvasRef.current) return;

    const canvas =
      new fabric.Canvas(
        canvasRef.current,
        {
          isDrawingMode: true,
          width:
            window.innerWidth - 610,
          height:
            window.innerHeight - 70,
          backgroundColor:
            '#ffffff'
        }
      );

    fabricCanvasRef.current =
      canvas;

    loadSession(roomId)
  .then((session) => {

    if (
      session &&
      session.canvasData
    ) {

      canvas.loadFromJSON(
        session.canvasData,
        () => {

          canvas.renderAll();

          toast.success(
            'Previous session restored'
          );
        }
      );
    }
  })
  .catch(() => {

    console.log(
      'No previous session found'
    );
  });

    if (canvas.freeDrawingBrush) {

      canvas.freeDrawingBrush.color =
        brushColor;

      canvas.freeDrawingBrush.width =
        brushSize;
    }

    socket.emit(
  'join-room',
  roomId,
  userId.current
);

    saveCanvasState();

    canvas.on(
      'path:created',
      (event) => {

        const path =
          (
            event as unknown as {
              path: fabric.Path;
            }
          ).path;

        if (!path) return;

        saveCanvasState();

        socket.emit(
          'draw',
          {
            roomId,
            path: path.toJSON()
          }
        );
      }
    );

    socket.on(
      'draw',
      (data: DrawEventData) => {

        fabric.util.enlivenObjects(
          [data.path],
          (objects: fabric.Object[]) => {

            objects.forEach((obj) => {
              canvas.add(obj);
            });

            canvas.renderAll();
          },
          'fabric'
        );
      }
    );

    socket.on(
      'cursor-move',
      (
        data: CursorPosition
      ) => {

        setCursors((prev) => {

          const filtered =
            prev.filter(
              (cursor) =>
                cursor.userId !==
                data.userId
            );

          return [
            ...filtered,
            data
          ];
        });
      }
    );

    socket.on(
      'chat-message',
      (data: ChatMessage) => {

        setMessages(
          (prev) => [
            ...prev,
            data
          ]
        );
      }
    );

    socket.on(
  'users-update',
  (updatedUsers: string[]) => {

    setUsers(updatedUsers);
  }
);

    const handleMouseMove = (
      event: MouseEvent
    ) => {

      socket.emit(
        'cursor-move',
        {
          roomId,
          x: event.clientX,
          y: event.clientY,
          userId:
            userId.current
        }
      );
    };

    window.addEventListener(
      'mousemove',
      handleMouseMove
    );

    const handleResize = () => {

      canvas.setWidth(
        window.innerWidth - 610
      );

      canvas.setHeight(
        window.innerHeight - 70
      );

      canvas.renderAll();
    };

    window.addEventListener(
      'resize',
      handleResize
    );

    const autoSave =
  setInterval(async () => {

    const json =
      canvas.toJSON();

    await saveSession(
      roomId,
      json
    );

  }, 5000);

    return () => {

      canvas.dispose();
      clearInterval(autoSave);

      window.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      window.removeEventListener(
        'resize',
        handleResize
      );
    };

  }, [roomId]);

  useEffect(() => {

    const canvas =
      fabricCanvasRef.current;

    if (!canvas) return;

    if (canvas.freeDrawingBrush) {

      canvas.freeDrawingBrush.color =
        brushColor;

      canvas.freeDrawingBrush.width =
        brushSize;
    }

  }, [brushColor, brushSize]);

  return (
    <div
      className="
        d-flex
        h-100
        position-relative
      "
    >

      <Toolbar
        undo={undo}
        redo={redo}
        clearCanvas={clearCanvas}
        downloadImage={downloadImage}
        downloadPDF={downloadPDF}
      />

      <div
        className="
          flex-grow-1
          position-relative
        "
      >

        <canvas
          ref={canvasRef}
        />

        {cursors.map((cursor) => (

          <Cursor
            key={cursor.userId}
            x={cursor.x}
            y={cursor.y}
            userId={cursor.userId}
          />

        ))}

      </div>

      <ChatPanel
        messages={messages}
        sendMessage={sendMessage}
      />

      <UsersPanel
  users={users}
/>

    </div>
  );
}

export default WhiteboardCanvas;