import { useParams }
  from 'react-router-dom';

import WhiteboardCanvas
  from '../components/Whiteboard/WhiteboardCanvas';

import keycloak
  from '../auth/keycloak';

function WhiteboardPage() {

  function copyInviteLink() {

  navigator.clipboard.writeText(
    window.location.href
  );
}

  const { roomId } = useParams();
  const username =
  keycloak.tokenParsed?.preferred_username;

  return (
    <div className="
      vh-100
      overflow-hidden
    ">
      <div
        className="
          bg-dark
          text-white
          px-4
          py-3
          d-flex
          justify-content-between
          align-items-center
        "
      >
        <h5 className="m-0">
          Realtime Whiteboard
        </h5>

        <div
  className="
    d-flex
    align-items-center
    gap-3
  "
>
<div>
  Welcome,
  {' '}
  {username}
</div>
  <div>
    Room:
    {' '}
    {roomId}
  </div>

  <button
    className="
      btn
      btn-danger
      btn-sm
    "
    onClick={() =>
      keycloak.logout()
    }
  >
    Logout
  </button>
  <button
  className="
    btn
    btn-primary
    btn-sm
  "
  onClick={copyInviteLink}
>
  Share
</button>

</div>
      </div>

      <WhiteboardCanvas
        roomId={roomId || ''}
      />
    </div>
  );
}

export default WhiteboardPage;