import { useState, useEffect } from "react";

import { getNotifications } from "../services/notificationService";

const useNotification = (
  page,
  limit,
  type
) => {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    fetchData();
  }, [page, limit, type]);

  const fetchData = async () => {
    setLoading(true);

    try {
      const data =
        await getNotifications(
          page,
          limit,
          type
        );

      const readIds =
        JSON.parse(
          localStorage.getItem(
            "readNotifications"
          )
        ) || [];

      const updated = data.map(
        (item) => ({
          ...item,
          read: readIds.includes(
            item.ID
          ),
        })
      );

      setNotifications(updated);
    } catch (err) {
      setError(
        "Failed to load notifications"
      );
    }

    setLoading(false);
  };

  return {
    notifications,
    setNotifications,
    loading,
    error,
  };
};

export default useNotification;