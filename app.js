var birthdate = prompt("What is your birthdate? (YYYY-MM-DD)");
if (birthdate !== null) 
{
    var currentYear = new Date().getFullYear();
    var age = currentYear - birthdate;
    var message = ("hi\nyour age is" + " " + age);
  if (age > 18){
    console.log("\nhe is eligible to vote.");
  }
    else if (age > 15){
    console.log("\nhe is a highschool student.");
    }
    else if (age > 5){
    console.log("\nhe is a child.");
    }
    else {
    console.log("\nhe is a baby.");
    }
 alert (message);
} else {
    alert("No birthdate provided.");
}
