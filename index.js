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


class User{
    #login;
    constructor(login){
        this.login = this.#login;
    }
    set login(value){
        if(typeof value!== 'string'){
            throw new TypeError('type must be string')
        }
        this.#login = value;
        if (value.trim().length<3|| value.trim().length>15) {
            throw new RangeError('length 3..15')
        }
    }
    get login(){
        return this.#login
    }

}
try {
    const user = new User('    ');
    console.log(user);
    
} catch(error){
    console.error(error);
}