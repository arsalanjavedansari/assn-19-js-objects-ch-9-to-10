/////// chapter 9   Arrays


///////Question 01

// var student_names = [];   


//////Question 02


// var student_names = students();



//////Question 03


// var names = ["Arsalan", 'Hunzala', 'Ubaid'];  




/////Question 04

// var numbers = [1, 2, 3, 4, 5];




///////Question 05 



// var boolean = [true, false, true, false]




//////Question 06



// var mixed_array = ["Arsalan", 21, true]


////Question 07


// var available_educations = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.PHIL", "PHD"];

// document.write("<h2> Qualifications:</h2>")
// document.write("<ol>")
// document.write("<li>" + available_educations[0]+"</li>")
// document.write("<li>" + available_educations[1] +"</li>")
// document.write("<li>" + available_educations[2] +"</li>")
// document.write("<li>" + available_educations[3] +"</li>")
// document.write("<li>" + available_educations[4] +"</li>")
// document.write("<li>" + available_educations[5] +"</li>")
// document.write("<li>" + available_educations[6] +"</li>")
// document.write("<li>" + available_educations[7] +"</li>")
// document.write("</ol>")



///////Question 08

// let student_names = ["Ahmad", "Asad", "Hamza"];

// let scores = [350, 400, 450];

// let total_marks = 500


// document.write("<h2>Score of Ahmad is " + scores[0]+"."+" Percentage: "+ ((scores[0] / total_marks) * 100)+"%"+ "</h2>")
// document.write("<h2>Score of Asad is " + scores[1]+"."+" Percentage: "+ ((scores[1] / total_marks) * 100)+ "%"+ "</h2>")
// document.write("<h2>Score of Hamza is " + scores[2]+"."+" Percentage: "+ ((scores[2] / total_marks) * 100)+"%"+ "</h2>")



///////Question 09

// let colors = ["Red","Green", "Blue"];

// document.write(colors)



//////Question 09    a


// let colors = ["Red","Green", "Blue"];

// let user_input = prompt("enter the color name that you would like to add at the start of array.")


// colors.unshift(user_input);

// document.write(colors)


///////Question 09    b

// let colors = ["Red","Green", "Blue", "purple", "orange"];

// let user_input = prompt("enter the color name that you would like to add at the end of array.")

// colors.push(user_input)

// document.write(colors)



/////Question 09    c

// colors.unshift("purple", "orange");


// document.write(colors)



//////Question 09    d


// colors.shift();

// document.write(colors);



////Question 09     e


//  colors.pop();

//  document.write(colors)



//////Question 09   f


// let user_input = prompt("Enter the index position(in number) at which you would like to add a new color");
// let user_input_2 = prompt("Enter the color name that you would like to add on selected index position")
// colors.splice(user_input, 0 , user_input_2)

// document.write(colors)




//////Question 09   g


// let user_input = prompt("Enter the index position(in number) at which you would like to start deleting colors");
// let user_input_2 = prompt("How many colors you want to delete(in number)?");

// colors.splice(user_input, user_input_2);

// document.write(colors);



//////Question 10


// let students_scores = [320, 230, 480, 120];

// document.write("students_scores: " + " "+ students_scores + "<br>")

// students_scores.sort();

// let ordered_scores = students_scores;
// document.write("ordered_scores: " + " "+ ordered_scores);



///////Question 11 

// let cities = ["Karachi", "Islamabad", "Quetta", "Lahore", "Peshawar"];

// document.write("Cities list: <br>" +" " +cities+ "<br>");


// let selected_cities= cities.slice(2,4)

// document.write("Selected Cities: <br>" +" " + selected_cities)



///////Question 12



// let array = ["this", "is", "my", "cat"];

// document.write("Array: <br>"+ array + "<br><br>")

// let arr_join = array.join(" ");

// document.write("String:  <br>" + arr_join);



////////Question 13


// let empty_array = [];
// document.write("empty_array" + empty_array)

// empty_array.push("Keyboard");
// empty_array.push("Mouse");
// empty_array.push("Printer");
// empty_array.push("Monitor");


// document.write("Devices: <br>" + empty_array + "<br><br>");

// document.write("Out: <br>"+ empty_array.shift() + "<br>");
// document.write("Out: <br>"+ empty_array.shift() + "<br>");
// document.write("Out: <br>"+ empty_array.shift() + "<br>");
// document.write("Out: <br>"+ empty_array.shift() + "<br>");




////////Question 14


// let empty_array_00 = [];


// empty_array_00.push("Keyboard");
// empty_array_00.push("Mouse");
// empty_array_00.push("Printer");
// empty_array_00.push("Monitor");

// document.write("Devices: <br>" + empty_array_00 + "<br><br>")


// document.write("Out: <br>" + empty_array_00.pop() + "<br>")
// document.write("Out: <br>" + empty_array_00.pop() + "<br>")
// document.write("Out: <br>" + empty_array_00.pop() + "<br>")
// document.write("Out: <br>" + empty_array_00.pop() + "<br>")




/////Question 15


// let Phone_Manufactures = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Google"]

// document.write("<h1>Phones Dropdown list </h1> <br>");

// document.write("<select>")
// document.write("<option>" + Phone_Manufactures[0] + "</option>")
// document.write("<option>" + Phone_Manufactures[1] + "</option>")
// document.write("<option>" + Phone_Manufactures[2] + "</option>")
// document.write("<option>" + Phone_Manufactures[3] + "</option>")
// document.write("<option>" + Phone_Manufactures[4] + "</option>")
// document.write("<option>" + Phone_Manufactures[5] + "</option>")
// document.write("</select>")







//////////////////////////////   End of Array Chapter /////////////////////////////




/////////////// chapter 10 loops


//////Question 01

// let multi_array = [[]];

// console.log(multi_array);


//////Question 02



// let matrix = [
//     [0,1,2,3],
//     [1,0,1,2],
//     [2,1,0,1]
// ];



// document.write(matrix[0].join(" ") + "<br>")
// document.write(matrix[1].join(" ") + "<br>")
// document.write(matrix[2].join(" ") + "<br>")

// console.log(matrix[0].join(" "))
// console.log(matrix[1].join(" "))
// console.log(matrix[2].join(" "))




////Question 03

// for(let i = 0; i <= 10 ; i++){
//     document.write(i+"<br>")
// }




//////Question 04

// let user_input = prompt("Enter any number for multiplication table")

// let user_input_00 = prompt("Enter length of multiplication (In numbers)");

// document.write("<h2> Multiplication number of " + user_input + "</h2>")
// document.write("<h2> Length " + user_input_00 + "</h2>")
// for (let i = 1; i <= user_input_00; i++){
//     document.write(user_input + " x " + i + " = " + user_input_00 *i + "<br>")
// }




//////Question 05


// let fruits_array = ['Apple', 'Banana', 'Mango', 'Orange', 'Strawberry'];

// for(let i = 0 ; i < fruits_array.length; i++){
//     document.write(fruits_array[i] + "<br>")
// }


// for(let i = 0; i < fruits_array.length ; i++){
//     document.write("<br>Element at index " + i + " is " + fruits_array[i]+".")
// }




//////Question 06   a

// document.write("Counting: <br><br>")
// for(let i = 0; i < 16 ; i++){
//     document.write(i + ",")
// }




// //////Question 06   b

// document.write("<br><br> Reverse Counting:  <br><br>")
// for(let i = 10; i >= 1 ; i--){
//     document.write(i + ",")
// }



// //////Question 06   c 

// document.write("<br><br> Even:   <br><br>" )
// for(let i = 0; i <= 20 ; i+=2){
//     document.write(i + ",")
// }




// //////Question 06 d


// document.write("<br><br> Odd:   <br><br>")
// for(let i = 1; i <=19; i+=2){
//     document.write(i + ",")
// }



// //////// Question 06  e


// document.write("<br><br> Series:   <br><br>")

// for(let i = 2; i <= 20 ; i+=2){
//     document.write(i + "k" + ", ")
// }



////////// Question 07 


// let A = ['cake', 'apple pie', 'cookie', 'chips', 'patties']
// let user_input = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?")
// let isfound = false
// let item_index = -1


// for (let i = 0 ; i < A.length ;i++){
//     if(user_input.toLowerCase()===A[i]){
//         isfound = true
//         item_index = i
//         break
//     }
// }

// if(isfound){
//     alert(user_input + " is available at index " + item_index + " in our bakery")
// }
// else{
//     alert("We are sorry. "+ user_input + " is not available in our bakery")
// }





/////////// Question 08


// let A = [24, 53, 78, 91, 12];

// document.write("Array Items: "+ A)

// let largest_num = A[0]

// for(let i = 0; i < A.length; i++){
//     if(A[i] > largest_num){
//         largest_num = A[i]
//     }
// }

// document.write(" <br> The largest number is " + largest_num)





//////Question   09


// let A = [24, 53, 78, 91, 12];

// document.write("Array Items: "+ A)

// let smallest_num = A[0]

// for(let i = 0; i < A.length; i++){
//     if(A[i] < smallest_num){
//         smallest_num = A[i]
//     }
// }

// document.write(" <br> The Smallest number is " + smallest_num)






////////  Question 10 


// for(let i = 5; i<=100 ; i+=5){
//     document.write(i+", ")
// }
























