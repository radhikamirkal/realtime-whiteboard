import {
  useNavigate
} from 'react-router-dom';

function HomePage() {

  const navigate =
    useNavigate();

  function createRoom() {

    const roomId =
      crypto.randomUUID();

    navigate(
      `/board/${roomId}`
    );
  }

  return (
    <div
      className="
        vh-100
        d-flex
        justify-content-center
        align-items-center
        bg-light
      "
    >

      <div
        className="
          bg-white
          p-5
          rounded-4
          shadow
          text-center
        "
        style={{
          width: '420px'
        }}
      >

        <h1
          className="
            fw-bold
            mb-3
          "
        >
          Realtime Whiteboard
        </h1>

        <p
          className="
            text-muted
            mb-4
          "
        >
          Collaborate with your
          team in real-time.
        </p>

        <button
          className="
            btn
            btn-primary
            w-100
            py-2
          "
          onClick={createRoom}
        >
          Create New Board
        </button>

      </div>

    </div>
  );
}

export default HomePage;