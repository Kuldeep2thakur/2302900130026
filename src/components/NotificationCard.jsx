function NotificationCard({
  item,
  handleRead,
}) {
  return (
    <div className="card">
      <h3>{item.Type}</h3>

      <p>{item.Message}</p>

      <small>{item.Timestamp}</small>

      <p
        className={
          item.read
            ? "status-read"
            : "status-unread"
        }
      >
        {item.read
          ? "✓ Read"
          : "● Unread"}
      </p>

      {!item.read && (
        <button
          onClick={() =>
            handleRead(item.ID)
          }
        >
          Mark as Read
        </button>
      )}
    </div>
  );
}

export default NotificationCard;