interface Person {
  name: string;
  age: number;
  email: string;
}

class Employee implements Person {
  name: string;
  age: number;
  email: string;
  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }
  displayInfo(): void {
    console.log(`${this.name}, ${this.age}, ${this.email}`);
  }
}

const emp = new Employee("John Doe", 30, "john.doe@example.com");
emp.displayInfo();

function handleInput(input: string | number): string | number {
  if (typeof input === "number") return input * 5;
  if (typeof input === "string") return input + "!";
  return 0;
}

console.log(handleInput("Hello World"));
console.log(handleInput(42));

abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;
  constructor(radius: number) {
    super();
    this.radius = radius;
  }
  calculateArea(): number {
    return Math.ceil(Math.PI * this.radius * this.radius);
  }
}

class Rectangle extends Shape {
  sideA: number;
  sideB: number;
  constructor(sideA: number, sideB: number) {
    super();
    this.sideA = sideA;
    this.sideB = sideB;
  }
  calculateArea(): number {
    return this.sideA * this.sideB;
  }
}

const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
