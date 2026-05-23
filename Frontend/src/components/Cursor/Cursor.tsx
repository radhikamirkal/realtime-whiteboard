interface Props {
  x: number;
  y: number;
  userId: string;
}

function Cursor({
  x,
  y,
  userId
}: Props) {

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 999
      }}
    >
      <div
        style={{
          width: '14px',
          height: '14px',
          backgroundColor: '#0d6efd',
          borderRadius: '50%'
        }}
      />

      <div
        className="
          bg-dark
          text-white
          px-2
          py-1
          rounded
          small
          mt-1
        "
      >
        {userId}
      </div>
    </div>
  );
}

export default Cursor;