  var firstname = prompt (" Enter your first name:");
  var age = +prompt (" Enter your age:");
  var gender= prompt (" Enter your gender:");
  var color = prompt (" Enter your color" ,"black");

  alert( "Processing your data please wait a minute" )

//   document.write("<h1>" +firstname + age + gender + color  +"</h1>");

  if(firstname != "mubashir"){
   document.write(
 "<h1> SAHI NAAM LIKH OYE ! </h1>"
    )
  }
 else{
     document.write(
  "  <h1> your name is :  " +firstname + "</h1>"
    );
 }
  if(age != 19){
   document.write(
 " <h1>SAHI UMER LIKH OYE ! </h1>"
    )
  }
 else{
   document.write(
  "  <h1>  your age is :  " +age + "</h1>"
    )
 }
  if(gender!= "male"){
document.write(
 "<h1>SAHI GENDER LIKH BHAI PLZ! </h1>"
    )
  }
 else{
    document.write(
 "  <h1>  your gender is :  " + gender + "</h1>"
    )
 }
  if(color!= "black"){
   document.write(
 "  <h1>JHOOT MAT BOL SAHI COLOR LIKH UPER </h1>"
    )
  }
 else{
    document.write(
 "  <h1> your precious color is :  " + color + "</h1>"
    )
 }



