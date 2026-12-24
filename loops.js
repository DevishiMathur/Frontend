//loops are normal like the c/c++ loops 
var i; // not const cause we cant change const's value after decleration;
for(i=1 ; i<11 ; i++){
  console.log('2 x '+i+' = '+i*2);
}

//loops in array 
var arr =['A','B','C'];
for(var i=0 ; i<3 ; i++){
  console.log("Element "+arr[i]+ " at index :", i);
}

var i=5;
while(i>0){
  console.log(i);
  i--;
}
console.log("only printing even numbers in desc order");
var i=10;
while(i>=0){
  if(i%2==0){
    console.log(i);
  }
  i--;
}