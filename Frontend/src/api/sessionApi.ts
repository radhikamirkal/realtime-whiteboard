import axios
  from 'axios';

const API_URL =
  import.meta.env
    .VITE_API_URL;

export async function saveSession(
  roomId: string,
  canvasData: object
) {

  await axios.post(
    `${API_URL}/session`,
    {
      roomId,
      canvasData
    }
  );
}

export async function loadSession(
  roomId: string
) {

  const response =
    await axios.get(
      `${API_URL}/session/${roomId}`
    );

  return response.data;
}