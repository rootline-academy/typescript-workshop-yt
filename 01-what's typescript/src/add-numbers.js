function addNumbers(first, second) {
  if (typeof first === "number" && typeof second === "number")
    return first + second;

  throw new Error("Error");
}

console.log(addNumbers(1, 2));
console.log(addNumbers(12, 5));
console.log(addNumbers(12, 5));
console.log(addNumbers(12)); // 12 undefined
console.log(addNumbers()); // undefined undefined
