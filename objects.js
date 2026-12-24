/*Objects are created like dictionary in python */
var emptyObj={};
var personObj ={
  firstName : "Devishi",
  lastName : "Mathur"
}
/*sep using a ',' and not ';' - dictionary creation in python

MEMBER ADDRESSING - 
1. members can be addressed using []
2. using '.' 
refer the image.png for the difference- 
essentially - agar dynamic searching karne hai then [], static - . 

STANDARD - user.name == user["name"] - normal data access kar rahe hai
DYNAMIC VARIABLES - user[Title] -> shows the method named Title: if title is developer or doctor then it'll show that
                    user.Title -> will look for the property called Title and not the method 
*/

personObj.age = 23;
personObj["salary"] = 14000;

delete personObj.age;

console.log('salary' in personObj);
