import axios from "axios";

const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export const getNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  try {
    const token =
      localStorage.getItem("token");

    console.log("Token:", token);

    const response = await axios.get(
      API_URL,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          page,
          limit,
          notification_type: type,
        },
      }
    );

    console.log(response.data);

    return response.data.notifications;
  } catch (error) {
    console.log(
      "API Error:",
      error.response?.data
    );
    return [];
  }
};