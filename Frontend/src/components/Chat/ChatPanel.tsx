import {
  useState
} from 'react';

import type {
  ChatMessage
} from '../../types/whiteboard';

interface Props {
  messages: ChatMessage[];
  sendMessage: (
    message: string
  ) => void;
}

function ChatPanel({
  messages,
  sendMessage
}: Props) {

  const [
    input,
    setInput
  ] = useState('');

  function handleSend() {

    if (!input.trim()) return;

    sendMessage(input);

    setInput('');
  }

  return (
    <div
      className="
        bg-white
        border-start
        d-flex
        flex-column
      "
      style={{
        width: '300px'
      }}
    >

      <div
        className="
          p-3
          border-bottom
          fw-bold
        "
      >
        Live Chat
      </div>

      <div
        className="
          flex-grow-1
          overflow-auto
          p-3
        "
      >
        {messages.length === 0 ? (

  <div
    className="
      text-muted
      text-center
      mt-5
    "
  >
    No messages yet
  </div>

) : (

  messages.map((message) => (

    <div
      key={message.id}
      className="mb-3"
    >

      <div className="fw-bold">
        {message.user}
      </div>

      <div>
        {message.message}
      </div>

    </div>

  ))

)}
      </div>

      <div className="p-3 border-top">

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Type message..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleSend}
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatPanel;