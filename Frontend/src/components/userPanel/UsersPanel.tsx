interface Props {
  users: string[];
}

function UsersPanel({
  users
}: Props) {

  return (
    <div
      className="
        bg-white
        border-start
        p-3
      "
      style={{
        width: '220px'
      }}
    >

      <h6 className="fw-bold mb-3">
        Connected Users
      </h6>

      {users.map((user) => (

        <div
          key={user}
          className="
            d-flex
            align-items-center
            gap-2
            mb-3
          "
        >

          <div
            style={{
              width: '10px',
              height: '10px',
              backgroundColor: '#198754',
              borderRadius: '50%'
            }}
          />

          <span>
            {user}
          </span>

        </div>

      ))}

    </div>
  );
}

export default UsersPanel;