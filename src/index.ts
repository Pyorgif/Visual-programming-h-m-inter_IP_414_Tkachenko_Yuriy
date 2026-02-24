

interface User{
    id : number;
    name : string;
    email? : string;
    isActive : boolean;
}

function createUser(
  
  isActive: boolean = true //не понимаю как задать его еще
): User {
  return { id, name, email, isActive };
}

const user1 = createUser(1, "Max", );
console.log(user1);

interface Book {
  title: string;                       
  author: string;                      
  year?: number;                       
  genre: "fiction" | "non-fiction";    
}

function createBook(book: Book): Book {
  return book;
}
const book = createBook({
  title: "war and peace",
  author: "Lev Tolstoy",
  genre: "fiction",
});

console.log(book);

function calculateArea(shape: "circle", params: { radius: number }): number;
function calculateArea(shape: "square", params: { side: number }): number;

function calculateArea(
  shape: "circle" | "square",
  params: { radius?: number; side?: number }
): number {
  if (shape === "circle") {
    if (params.radius === undefined) { //без этого ругается
      throw new Error("для круга нужен radius");
    }
    return Math.PI * params.radius ** 2;
  }

  if (shape === "square") {
    if (params.side === undefined) {
      throw new Error("для квадрата нужен side");
    }
    return params.side ** 2;
  }

  throw new Error("Неизвестная фигура");
}

const circleArea = calculateArea("circle", { radius: 5 });
console.log(circleArea); 

const squareArea = calculateArea("square", { side: 5 });
console.log(squareArea);


type Status = "active" | "inactive" | "new";
function getStatusColor(status: Status): string {
  switch (status) {
    case "active":
      return "green";
    case "inactive":
      return "red";
    case "new":
      return "blue";
  }
}
console.log(getStatusColor("active"));   
console.log(getStatusColor("inactive")); 
console.log(getStatusColor("new"));  
    


type StringFormatter = (value: string, uppercase?: boolean) => string;

const upFirst: StringFormatter = (value, uppercase = false) => {
  const result = value.charAt(0).toUpperCase() + value.slice(1);
  return uppercase ? result.toUpperCase() : result;
};

const cutAndFormat: StringFormatter = (value, uppercase = false) => {
  const cutting = value.trim();
  return uppercase ? cutting.toUpperCase() : cutting;
};

console.log(upFirst("test")); 
// "Hello world"

console.log(upFirst("test", true)); 
// "HELLO WORLD"

console.log(cutAndFormat("  test ")); 
// "hello world"

console.log(cutAndFormat("  test", true)); 
// "HELLO WORLD"

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr.length > 0 ? arr[0] : undefined;
}

const numbers = [1, 2, 3];
const firstNumber = getFirstElement(numbers);

console.log(firstNumber); 

const emptyNumbers: number[] = [];
console.log(getFirstElement(emptyNumbers)); 

const strings = ["first", "second", "third"];
const firstString = getFirstElement(strings);

console.log(firstString); 

const emptyStrings: string[] = [];
console.log(getFirstElement(emptyStrings));

interface HasId {
  id: number;
}

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

interface racer extends HasId {
  title: string;
}

const racers: racer[] = [
  { id: 36, title: "Max Verstappen" },
  { id: 52, title: "Lewis Hamilton" },
];

const racer = findById(racers, 52);
console.log(racer);
