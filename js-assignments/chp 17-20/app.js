//  chapter 17- 20



// var multiArray = [ [], [], [] ];



// var arr= [1,2,3,4,5,6,7,8,9,10]

// document.write(arr[0]+"<br>")
// document.write(arr[1]+"<br>")
// document.write(arr[2]+"<br>")
// document.write(arr[3]+"<br>")
// document.write(arr[4]+"<br>")
// document.write(arr[5]+"<br>")
// document.write(arr[6]+"<br>")
// document.write(arr[7]+"<br>")
// document.write(arr[8]+"<br>")
// document.write(arr[9])


// var num = prompt("enter any number to show its multiplication table" )
// var length = prompt("enter multliplication table length" )

// var sum = num*length
//  document.write(sum)


// var arr=["apple", "banana", "mango", "orange", 
// "strawberry"]


// document.write(arr[0]+"<br>")
// document.write(arr[1]+"<br>")
// document.write(arr[2]+"<br>")
// document.write(arr[3]+"<br>")
// document.write(arr[4]+"<br>" +"<br>"+"<br>"+"<br>")


// document.write("Element at index 0 is :  " +arr[0]+"<br>")
// document.write("Element at index 1 is :  " +arr[1]+"<br>")
// document.write("Element at index 2 is :  " +arr[2]+"<br>")
// document.write("Element at index 3 is :  " +arr[3]+"<br>")
// document.write("Element at index 4 is :  " +arr[4])



//  var items = ["cake", "apple pie", "cookie", "chips" ," patties"]


//  var userInp = prompt("Welcome to our bakery what would you like to have")


//   userInp = userInp.toLowerCase();

//  if (items.includes(userInp)) {
//     document.write("This item is available  in our bakery at index :" +items[i])
//  } 
//  else {
//     document.write("Sorry this item is not available in our bakery")
//  }


    let items = ["cake", "apple pie", "cookie", "chips", "patties"];

    
    let userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

    userInput = userInput.toLowerCase();


    if (items.includes(userInput)) {
     document.write (userInput + " is available in our bakery!");
    } else {
     document.write  ("We are sorry. " + userInput + " is not available in our bakery.");
    }
