//OUTPUT - end every statement with a semicolon
console.log("Hello world");

//Variables - 
const num=3;
const myString = "this is JavaScript";
const myBool= true;

const n=null; //null isnt in caps
console.log(n);

//array 
var myArray = [1,2,3];
var arr = new Array(1,2,3);
console.log(myArray[1]);

var arr = [];
arr[3]="hello";
console.log(arr);

//push and pop 
arr.push(1);
arr.push(2);
arr.push(4);
console.log(arr);
arr.pop();
console.log(arr);

//queues - shift and unshift act like push and pop but at the starting of the list rather than last 
var myQueue =[];
myQueue.push(1);
myQueue.push(2);
myQueue.push(3);
console.log(myQueue.shift()); //shift - remove the variables of the array in the exact order they were inserted in
console.log(myQueue.shift());
console.log(myQueue.shift());

var c =[1,2,3];
c.unshift(0);
console.log(c);

/*SPLICING
removes the array from (starting_index, number_of_elements)
makes a new array
*/
var mySplice=[0,1,2,3,4,5,6,7,8,9];
var splice=mySplice.splice(3,5);
console.log(splice);
console.log(mySplice);