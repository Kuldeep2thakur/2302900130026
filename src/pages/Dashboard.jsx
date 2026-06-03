import { useState } from "react";

import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import NotificationCard from "../components/NotificationCard";
import PriorityNotifications from "../components/PriorityNotifications";

import useNotification from "../hooks/useNotification";
import { getPriorityScore } from "../utils/priority";

function Dashboard() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");

  const {
    notifications,
    setNotifications,
    loading,
    error,
  } = useNotification(page, 10, type);

  const handleRead = (id) => {
    const updatedNotifications =
      notifications.map((item) =>
        item.ID === id
          ? {
              ...item,
              read: true,
            }
          : item
      );

    setNotifications(updatedNotifications);

    const readIds = updatedNotifications
      .filter((item) => item.read)
      .map((item) => item.ID);

    localStorage.setItem(
      "readNotifications",
      JSON.stringify(readIds)
    );
  };

  const priorityNotifications =
    [...notifications]
      .filter((item) => !item.read)
      .sort(
        (a, b) =>
          getPriorityScore(b) -
          getPriorityScore(a)
      )
      .slice(0, 5);

  const total = notifications.length;

  const unread = notifications.filter(
    (item) => !item.read
  ).length;

  const placements =
    notifications.filter(
      (item) =>
        item.Type === "Placement"
    ).length;

  if (loading) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>
         Campus Notification Dashboard
      </h1>

      <Filter setType={setType} />

      {/* Stats Cards */}
      <div className="stats">
        <div className="stat-card">
          <h3>{total}</h3>
          <p>Total Notifications</p>
        </div>

        <div className="stat-card">
          <h3>{unread}</h3>
          <p>Unread</p>
        </div>

        <div className="stat-card">
          <h3>{placements}</h3>
          <p>Placements</p>
        </div>
      </div>

      {/* Priority Section */}
      <PriorityNotifications
        data={priorityNotifications}
        handleRead={handleRead}
      />

      <hr />

      <h2>All Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications found</p>
      ) : (
        notifications.map((item) => (
          <NotificationCard
            key={item.ID}
            item={item}
            handleRead={handleRead}
          />
        ))
      )}

      <Pagination
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export default Dashboard;