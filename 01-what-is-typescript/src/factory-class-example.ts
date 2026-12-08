function factoryClass<TKey extends string>(classes: Record<TKey, string>) {
  return function (type: TKey, ...otherClasses: string[]) {
    return `${classes[type]} ${otherClasses.join(" ")}`.trim();
  };
}

const applicationColors = {
  PRIMARY: "text-blue-500 text-2xl",
  SECONDARY: "text-white-300",
};

const classMerge = factoryClass(applicationColors);

console.log(classMerge("PRIMARY", "border-radius"));
console.log(classMerge("SECONDARY", "border-radius text-bold"));
