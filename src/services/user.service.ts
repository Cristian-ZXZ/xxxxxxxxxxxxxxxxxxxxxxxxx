
import { readFileSync } from "fs";

const users = JSON.parse(
  readFileSync(new URL("../models/users.json", import.meta.url), "utf-8")
);


type User = {
  id?: number;
  name: string;
  email: string;
};

let userData = [...users]; // array mutable para CRUD

export const getUsersService = async () => {
  return userData;
};

export const createUserService = async (user: User) => {
  const newUser = { id: Date.now(), ...user };
  userData.push(newUser);
  return newUser;
};
