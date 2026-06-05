// DEPRECATED - replaced by WordPress authentication

type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

const users: User[] = [];

// FIND USER
export function findUserByEmail(email: string) {
  return users.find((u) => u.email === email);
}

// CREATE USER
export function createUser(user: User) {
  users.push(user);
  return user;
}
