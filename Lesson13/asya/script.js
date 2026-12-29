// 1. Check Password Length
function checkPassword(password) {
  if (password.length >= 8) {
    console.log("Password length is sufficient.");
  } else {
    console.log("Password is too short.");
  }
}
checkPassword("12345678");
checkPassword("abc");

// 2. Uppercase Name
function uppercaseName(name) {
  console.log(name.toUpperCase());
}
uppercaseName("John Doe");

// 3. Lowercase Email
function normalizeEmail(email) {
  console.log(email.toLowerCase());
}
normalizeEmail("USER@Example.COM");

// 4. Extract Domain
function getDomain(email) {
  const atIndex = email.indexOf("@");
  console.log(email.slice(atIndex + 1));
}
getDomain("user@example.com");

// 5. Check Substring
function containsWord(sentence, word) {
  if (sentence.includes(word)) {
    console.log(`${word} found in sentence.`);
  } else {
    console.log(`${word} not found in sentence.`);
  }
}
containsWord("JavaScript is fun", "fun");
containsWord("JavaScript is fun", "python");

// 6. File Extension Check
function checkFileExtension(filename) {
  if (filename.endsWith(".pdf")) {
    console.log("This is a PDF file.");
  } else {
    console.log("Not a PDF file.");
  }
}
checkFileExtension("report.pdf");
checkFileExtension("image.png");

// 7. Compare Numbers (if-else)
function compareNumbers(a, b) {
  if (a > b) {
    console.log("a is bigger");
  } else if (b > a) {
    console.log("b is bigger");
  } else {
    console.log("Numbers are equal");
  }
}
compareNumbers(10, 5);
compareNumbers(3, 8);
compareNumbers(4, 4);

// 8. Compare Strings (case-insensitive)
function areEqualIgnoreCase(str1, str2) {
  if (str1.toLowerCase() === str2.toLowerCase()) {
    console.log("Strings are equal.");
  } else {
    console.log("Strings are not equal.");
  }
}
areEqualIgnoreCase("Hello", "hello");
areEqualIgnoreCase("cat", "dog");

// 9. String Truncation
function truncateString(text, maxLength) {
  if (text.length > maxLength) {
    console.log(text.slice(0, maxLength) + "...");
  } else {
    console.log(text);
  }
}
truncateString("Hello World", 5);
truncateString("Hi", 5);

// 10. Check Even or Odd (if-else)
function evenOrOdd(number) {
  if (number % 2 === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}
evenOrOdd(4);
evenOrOdd(7);

// 11. URL Protocol Checker
function checkProtocol(url) {
  if (url.toLowerCase().startsWith("https")) {
    console.log("Secure connection");
  } else {
    console.log("Unsecure connection");
  }
}
checkProtocol("https://example.com");
checkProtocol("http://example.com");

// 12. Switch: Day of the Week
function getDayOfWeek(num) {
  switch (num) {
    case 1:
      console.log("Monday");
      break;
    case 2:
      console.log("Tuesday");
      break;
    case 3:
      console.log("Wednesday");
      break;
    case 4:
      console.log("Thursday");
      break;
    case 5:
      console.log("Friday");
      break;
    case 6:
      console.log("Saturday");
      break;
    case 7:
      console.log("Sunday");
      break;
    default:
      console.log("Invalid day");
  }
}
getDayOfWeek(1);
getDayOfWeek(10);

// 13. Repeat a String
function repeatWord(word, times) {
  console.log(word.repeat(times));
}
repeatWord("ha", 3);

// 14. Replace Substring
function censorWord(sentence, target) {
  console.log(sentence.replaceAll(target, "****"));
}
censorWord("bad idea, very bad", "bad");

// 15. Check First Character (if-else)
function startsWithA(str) {
  if (str.charAt(0) === "A") {
    console.log("Starts with A");
  } else {
    console.log("Does not start with A");
  }
}
startsWithA("Apple");
startsWithA("Banana");

// 16. Slice Last N Characters
function sliceLastN(text, n) {
  console.log(text.slice(-n));
}
sliceLastN("JavaScript", 6);

// 17. Switch: Grade Checker
function gradeChecker(score) {
  if (score >= 90) {
    console.log("A");
  } else if (score >= 80) {
    console.log("B");
  } else if (score >= 70) {
    console.log("C");
  } else if (score >= 60) {
    console.log("D");
  } else {
    console.log("F");
  }
}
gradeChecker(95);
gradeChecker(74);
gradeChecker(50);

// 18. Character Replacement
function replaceCharacter(str, oldChar, newChar) {
  console.log(str.replaceAll(oldChar, newChar));
}
replaceCharacter("banana", "a", "o");

// 19. Capitalize First Letter
function capitalizeFirst(text) {
  const result = text.charAt(0).toUpperCase() + text.slice(1);
  console.log(result);
}
capitalizeFirst("hello world");
capitalizeFirst("javascript");

// 20. Switch: Traffic Light
function trafficLight(color) {
  switch (color) {
    case "red":
      console.log("Stop");
      break;
    case "yellow":
      console.log("Caution");
      break;
    case "green":
      console.log("Go");
      break;
    default:
      console.log("Invalid color");
  }
}
trafficLight("red");
trafficLight("green");
trafficLight("blue");

// 21. Check String Length (if-else)
function isLongString(str) {
  if (str.length > 10) {
    console.log("Long string");
  } else {
    console.log("Short string");
  }
}
isLongString("Hello World!");
isLongString("Hi");

// 22. Convert to Lowercase Then Check
function isSpam(text) {
  if (text.toLowerCase().includes("spam")) {
    console.log("This text is spam.");
  } else {
    console.log("This text is not spam.");
  }
}
isSpam("Buy now, not SPAM");
isSpam("Meeting at 3 PM");

// 23. Two-Part Initials
function getTwoPartInitials(fullName) {
  const parts = fullName.split(" ");
  const firstInitial = parts[0].charAt(0).toUpperCase();
  const secondInitial = parts[1].charAt(0).toUpperCase();
  console.log(`${firstInitial}.${secondInitial}.`);
}
getTwoPartInitials("John Doe");

// 24. Switch: Month to Season
function getSeason(monthNum) {
  switch (monthNum) {
    case 12:
    case 1:
    case 2:
      console.log("Winter");
      break;
    case 3:
    case 4:
    case 5:
      console.log("Spring");
      break;
    case 6:
    case 7:
    case 8:
      console.log("Summer");
      break;
    case 9:
    case 10:
    case 11:
      console.log("Autumn");
      break;
    default:
      console.log("Invalid month");
  }
}
getSeason(1);
getSeason(7);
getSeason(13);

// 25. Check If String Contains Number
function containsNumber(str) {
  if (str.match(/\d/)) {
    console.log("Contains number");
  } else {
    console.log("No number found");
  }
}
containsNumber("hello");
containsNumber("room 5");
containsNumber("abc123");

// 26. Pad a String
function padString(str, maxLength) {
  if (str.length < maxLength) {
    console.log(str.padEnd(maxLength, "*"));
  } else {
    console.log(str);
  }
}
padString("hi", 5);
padString("hello", 3);

// 27. If-Else: Voting Eligibility
function canVote(age) {
  if (age >= 18) {
    console.log("Can vote");
  } else {
    console.log("Too young to vote");
  }
}
canVote(20);
canVote(15);

// 28. Reverse a String
function reverseString(text) {
  const reversed = text.split("").reverse().join("");
  console.log(reversed);
}
reverseString("hello");

// 29. Check Substring Position
function findWordPosition(sentence, word) {
  const index = sentence.indexOf(word);
  if (index === -1) {
    console.log("Not found");
  } else {
    console.log(index);
  }
}
findWordPosition("I love JavaScript", "JavaScript");
findWordPosition("I love JavaScript", "Python");

// 30. Switch: Simple Calculator
function calculate(a, operator, b) {
  switch (operator) {
    case "+":
      console.log(a + b);
      break;
    case "-":
      console.log(a - b);
      break;
    case "*":
      console.log(a * b);
      break;
    case "/":
      console.log(a / b);
      break;
    default:
      console.log("Invalid operator");
  }
}
calculate(10, "+", 5);
calculate(10, "/", 2);
calculate(10, "%", 2);
