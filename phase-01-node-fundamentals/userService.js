import { readFile, writeFile } from "node:fs/promises";

export async function addUser(user) {
  try {
    const users = await getUsers();

    users.push(user);

    await saveUsers(users);

    return user;
  } catch (error) {
    console.error("Failed to add user:", error.message);
    throw error;
  }
}

export async function updateUser(id, updatedUser) {
  try {
    const users = await getUsers();

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return null;
    }

    users[index] = {
      ...users[index],
      ...updatedUser,
    };

    await saveUsers(users);

    return users[index];
  } catch (error) {
    console.error("Failed to update user:", error.message);
    throw error;
  }
}

export async function deleteUser(id) {
  try {
    const users = await getUsers();

    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return null;
    }

    const deletedUser = users.splice(index, 1)[0];

    await saveUsers(users);

    return deletedUser;
  } catch (error) {
    console.error("Failed to delete user:", error.message);
    throw error;
  }
}

export async function getUsers() {
  try {
    const data = await readFile("./users.json", "utf-8");

    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read users:", error.message);
    throw error;
  }
}

async function saveUsers(users) {
  const data = JSON.stringify(users, null, 2);

  await writeFile("./users.json", data, "utf-8");
}
