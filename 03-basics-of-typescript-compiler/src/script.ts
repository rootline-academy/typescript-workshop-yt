type User = {
  id: string;
  fullName: string;
  phoneNumber: number;
};

const user: User = {
  id: "1",
  fullName: "Yousef Dawood",
  phoneNumber: 12345,
};

console.log("Hi User");
console.log(user);

function addNumber(first: number, second: number) {
  return first + second;
}

console.log(addNumber(1, 2));
