import axios from "axios";

export const logEvent = async (
  level,
  pkg,
  message
) => {
  const token =
    localStorage.getItem("token");

  try {
    await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack: "frontend",
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (err) {
    console.log(err);
  }
};