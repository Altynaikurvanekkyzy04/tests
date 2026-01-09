const API_URL = "https://6916fac1a7a34288a27f1c00.mockapi.io/users";

export const getUserByUid = async (uid) => {
  const res = await fetch(`${API_URL}?uid=${uid}`);
  const data = await res.json();
  return data[0];
};

export const createUser = async (user) => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
};
