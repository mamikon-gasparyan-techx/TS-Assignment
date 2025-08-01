function rectangleArea(sideA: number, sideB: number): number {
  return sideA * sideB;
}

console.log(rectangleArea(3,5));

function sumOfNum(...numbers: number[]): number {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

console.log(sumOfNum(1,2,3));

enum Weekdays {
  Sunday,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
}

function currentDay() {
  const date = new Date();
  const day = date.getDay();
  return Weekdays[day];
}

console.log(currentDay());