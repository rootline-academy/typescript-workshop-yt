function factoryClass(classes) {
  return function (type, ...otherClasses) {
    return `${classes[type]} ${otherClasses.join(" ")}`.trim();
  };
}

const applicationColors = {
  PRIMARY: "text-blue-500 text-2xl",
  SECONDARY: "text-white-300",
};

const classMerge = factoryClass(applicationColors);

console.log(classMerge("PRIMARE", "border-radius"));
console.log(classMerge("SECONDARY", "border-radius text-bold"));
