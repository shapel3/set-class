// class Square {
//   //private - можна користуватися лише в межах класу
//   #side;
//   constructor(side) {
//     this.side = side;
//   }
//   //setter - встановити значення властивісті
//   set side(value) {
//     //number >0
//     if (typeof value !== "number") {
//       throw new TypeError("type must be number");
//     }
//     if (value <= 0) {
//       throw new RangeError("value must be positive");
//     }

//     this.#side = value;
//   }
//   //getter - отримати значення властивості
//   get side() {
//     return this.#side;
//   }
//   getArea() {
//     return this.side ** 2;
//   }
// }
// try {
//     const square = new Square(4);
//     console.log(square.getArea());

// } catch (error) {
//     console.error(error);

// }

// const square = new Square(7);
// //call setter
// // square.side = "qweqw";
// //call getter
// console.log(square.side);
// //square.side = '!!!!';
// console.log(square.getArea());

// class Circle {
//   #radius;
//   constructor(radius) {
//     this.radius = radius;
//   }

//   set radius(value) {
//     if (typeof value !== "number") {
//       throw new TypeError("type nust be number");
//     }
//     this.#radius = value;
//     if (value <= 0) {
//       throw new RangeError("value must be positive");
//      }
//   }
//   get radius() {
//     return this.#radius;
//   }
//   getArea() {
//     return this.#radius ** 2 * Math.PI;
//   }
//   getPerimeter(){
//     return 2 * Math.PI * this.#radius
//   }
// }
// try {
//   const circle = new Circle("lala");

// } catch (error) {
//   console.error(error);
// }

// class User {
//   #login;
//   constructor(login) {
//     this.login = login;
//   }
//   set login(value) {
//     if (typeof value !== "string") {
//       throw new TypeError("type must be string");
//     }
//     this.#login = value;
//     if (value.trim().length < 3 || value.trim().length > 15) {
//       throw new RangeError("length 3..15");
//     }
//   }
//   get login() {
//     return this.#login;
//   }
//   showHi() {
//     return "Hi,my login is" +this.#login;
//   }
//   askQuestion() {
//     return "my question:....";
//   }
// }

// // inherit - extends
// // Moderator - login - status
// class Moderator extends User {
//   #status;
//   constructor(login, status) {
//     super(login); // User constructor
//     this.status = status;
//   }
//   set status(value) {
//     if (typeof value !== "string") {
//       throw new TypeError("must be string");
//     }
//     if (value !== "main" && value !== "simple") {
//       throw new RangeError("must be : main or simple");
//     }
//     this.#status = value;
//   }
//   get status() {
//     return this.#status;
//   }
//   showHi() {
//     return super.showHi() + ",my status - " + this.#status;
//   }
//   askQuestion(){
//     return 'i am moderator,' + super.askQuestion();
//   }
// }
// const moderator = new Moderator("Bob", "main"); //'simple'
// console.log(moderator);
// console.log(moderator.showHi());
// console.log(moderator.askQuestion());

// try {
//   const user = new User("Anna ");
//   console.log(user);
// } catch (error) {
//   console.error(error);
// }

function throwErrorNumber(value) {
  if (typeof value !== "number " || value <= 0) {
    throw new Error("invalid value");
  }
}

class Product {
  #name;
  #price;
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  set name(value) {
    if (typeof value !== "string" || value.trim().length<3) {
      throw new Error("invalid value");
    }
    this.#name = value;
  }
  get name() {
    return this.#name;
  }
  set price(value) {
    throwErrorNumber(value);
    this.#price = value;
  }
  get price() {
    return this.#price;
  }
  getInfo() {
    return this.#name + ",price= " + this.#price;
  }
}

class RealProduct extends Product {
  #weight;
  constructor(name, price, weight) {
    super(name, price);
    this.weight = weight;
  }
  set weight(value) {
    throwErrorNumber(value);
    this.#weight = value;
  }
  get weight() {
    return this.#weight;
  }
    getInfo() {
    return super.getInfo() + ",price= " + this.#weight;
  }
}

class VirtualProduct extends Product {
  #size;
  constructor(name, price, size) {
    super(name, price);
    this.size = size;
  }
  set size(value) {
    throwErrorNumber(value);
    this.#size = value;
  }
  get size() {
    return this.#size;
  }
  getInfo() {
    return super.getInfo() + ",size= " + this.#size;
  }
}

try {
  const egg = new Product('egg', 3.54);
  console.log(egg);
  const disk = new RealProduct("music disk", 154, 0.05);
  console.log(disk);
} catch (error) {
  console.error(error);
}
