import { addUser, getUsers } from "./userService.js";

const PORT = Number(process.env.PORT || 3000);

console.log("Server port:", PORT);

const newUser = {
  id: 7,
  name: "Hihi",
  email: "hihi@example.com",
};

const addedUser = await addUser(newUser);

console.log("Added user:", addedUser);

const users = await getUsers();

console.log("All users:", users);
