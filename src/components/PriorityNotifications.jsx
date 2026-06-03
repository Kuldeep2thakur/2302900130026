import NotificationCard from "./NotificationCard";

function PriorityNotifications({
  data,
  handleRead,
}) {
  return (
    <div className="priority-section">
      <h2>
         Top Priority Notifications
      </h2>

      {data.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          handleRead={handleRead}
        />
      ))}
    </div>
  );
}

export default PriorityNotifications;