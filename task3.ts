function reverseArray<T>(arr: T[]): T[] {
  for (let i = 0; i < Math.floor(arr.length / 2); i++) {
    let temp = arr[arr.length - i - 1];
    arr[arr.length - i - 1] = arr[i];
    arr[i] = temp;
  }
  return arr;
}

console.log(reverseArray<number>([10, 32, 63, 4]));
console.log(reverseArray<string>(["abc", "bbmb", "nvf"]));

interface User {
  id: number;
  name: string;
  email: string;
}

type newUser = Pick<User, "id" | "name">;

const user: newUser = {
  id: 1,
  name: "John",
};

console.log(user);
