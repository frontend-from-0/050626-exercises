/*
1. Check Password Length
   - Define a function `checkPassword(password)` that checks if `password` length
     is at least 8 characters.
   - If >= 8, log: "Password length is sufficient."
   - Otherwise, log: "Password is too short."
   - Call the function with different passwords and log the result.
*/


function checkPassword(password) {
  // Validate the input type
  if (typeof password !== 'string') {
    console.log('Invalid input type. Please provide a password as a string and try again.');
    return;
  }

  // Check the minimum password length
  if (password.length >= 8) {
    console.log('Password length is sufficient.');
  } else {
    console.log('Password is too short.');
  }
}

console.log('Ex. 1. - Recipe App Password Check');

// Test cases
checkPassword('fruit');     // Too short
checkPassword('frontend');  // Exactly 8 characters
checkPassword('nutrition'); // Sufficient length
checkPassword(27021999);    // Invalid input type

console.log('-------------------------');
/*


2. Uppercase Name
   - Define a function `uppercaseName(name)` that converts a given name to uppercase.
   - Log the uppercase result to the console.
   - Example: "John Doe" -> "JOHN DOE"
*/
function uppercaseName(name) {
  // Validate the input type
  if (typeof name !== 'string') {
    console.log('Invalid input type. Please provide a name as a string and try again.');
    return;
  }

  // Convert the name to uppercase
  const result = name.toUpperCase();
  console.log(result);
}

console.log('Ex. 2. - Name Formatting');

// Test cases
uppercaseName("sule oztemiz");
uppercaseName("OcEAn pAttIsserIE");
uppercaseName("LATTE");
uppercaseName(123);

console.log('-------------------------');
/*
3. Lowercase Email
   - Define a function `normalizeEmail(email)` that returns a lowercased version of the email.
   - Log the normalized email to the console.
   - Example: "USER@Example.COM" -> "user@example.com"
*/

function normalizeEmail(email) {
  // Validate the input type
  if (typeof email !== 'string') {
    console.log('Invalid input type. Please provide an email address as a string and try again.');
    return;
  }

  // Normalize the email address
  const lowerCaseEmail = email.toLowerCase();
  console.log(lowerCaseEmail);
}

console.log('Ex. 3. - Email Normalization');

// Test cases
normalizeEmail("BABYGİRL@SWEETY.COM");
normalizeEmail("Dietetic@worlD.eu");
normalizeEmail("coffeelatte@example.org");
normalizeEmail(12345);

console.log('-------------------------');

/*
4. Extract Domain
   - Define a function `getDomain(email)` that uses `slice` or `substring` to
     extract everything after '@'.
   - Log the domain to the console.
   - Example: "user@example.com" -> "example.com"
*/
function getDomain(email) {
  // Validate the input type
  if (typeof email !== 'string') {
    console.log('Invalid input type. Please provide an email address as a string and try again.');
    return;
  }

  // Locate the @ character
  const index = email.indexOf('@');

  // Check if the @ character is missing
  if (index === -1) {
    console.log('Invalid email format. The @ character is missing. Please correct the address and try again.');
    return;
  }

  // Extract the domain
  const domain = email.slice(index + 1);
  console.log(domain);
}

console.log('Ex. 4. - Email Domain Extraction');

// Test cases
getDomain("nutrition@sıence.com");
getDomain("developer@software.eu");
getDomain("coffee.turkısch.com");
getDomain(12345);

console.log('-------------------------');

/*
5. Check Substring
   - Define a function `containsWord(sentence, word)` that checks if the `sentence`
     includes `word` (use the .includes() method).
   - If true, log: "<word> found in sentence."
   - Else, log: "<word> not found in sentence."
*/

function containsWord(sentence, word) {
  // Validate both input types
  if (typeof sentence !== 'string' || typeof word !== 'string') {
    console.log('Invalid input type. Please provide both the sentence and the word as strings and try again.');
    return;
  }

  // Check whether the sentence contains the word
  if (sentence.includes(word)) {
    console.log(`${word} found in sentence.`);
  } else {
    console.log(`${word} not found in sentence.`);
  }
}

console.log('Ex. 5. - Keyword Search');

// Test cases
containsWord("Fresh avocado salad recipe", "avocado");
containsWord("Learning JavaScript functions", "Python");
containsWord("Coffee and classical music", "coffee");
containsWord('Healthy recipes', 123);
containsWord('Learning JavaScript');

console.log('-------------------------');


/*
6. File Extension Check
   - Define a function `checkFileExtension(filename)` that checks if the filename
     ends with ".pdf" using .endsWith().
   - If it does, log: "This is a PDF file."
   - Otherwise, log: "Not a PDF file."
*/

function checkFileExtension(filename) {
  // Validate the input type
  if (typeof filename !== 'string') {
    console.log('Invalid input type. Please provide a filename as a string and try again.');
    return;
  }

  // Normalize the filename and check its extension
  const formatChecker = filename.trim().toLowerCase().endsWith('.pdf');

  if (formatChecker) {
    console.log('This is a PDF file.');
  } else {
    console.log('Not a PDF file.');
  }
}

console.log('Ex. 6. - File Extension Check');

// Test cases
checkFileExtension("sunglasses.pdf");
checkFileExtension("HtmlCssJavaScriptNotes.PDF");
checkFileExtension("dessert.html");
checkFileExtension("  PersianAlphabet.pdf  ");
checkFileExtension(12345);
checkFileExtension();

console.log('-------------------------');

/*
7. Compare Numbers (if-else)
   - Define a function `compareNumbers(a, b)` that:
     - Logs "a is bigger" if a > b
     - Logs "b is bigger" if b > a
     - Logs "Numbers are equal" if they are the same
*/
function compareNumbers(a, b) {
  // Validate both input types
  if (typeof a !== 'number' || typeof b !== 'number') {
    console.log('Invalid input type. Please provide two numbers and try again.');
    return;
  }

  // Reject NaN values
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.log('Invalid numeric value. NaN cannot be compared.');
    return;
  }

  // Compare the numbers
  if (a > b) {
    console.log('a is bigger');
  } else if (b > a) {
    console.log('b is bigger');
  } else {
    console.log('Numbers are equal');
  }
}

console.log('Ex. 7. - Compare Numbers');

// Test cases
compareNumbers(30, 15);
compareNumbers(10, 25);
compareNumbers(240, 240);
compareNumbers(0, -5);
compareNumbers(20, '10');
compareNumbers(15);

console.log('-------------------------');

/*
8. (Palindrome Check) Compare Strings (case-insensitive)
   - Define a function `areEqualIgnoreCase(str1, str2)` that converts both strings
     to lowercase and checks if they are the same using ===.
   - If equal, log: "Strings are equal."
   - Otherwise, log: "Strings are not equal."
   - Call the function with pairs like ("Hello", "hello") and ("cat", "dog").
*/

function areEqualIgnoreCase(str1, str2) {
  // Validate both input types
  if (typeof str1 !== 'string' || typeof str2 !== 'string') {
    console.log('Invalid input type. Please provide two strings and try again.');
    return;
  }

  // Normalize both strings
  const lowerStr1 = str1.toLowerCase();
  const lowerStr2 = str2.toLowerCase();

  // Perform a case-insensitive comparison
  if (lowerStr1 === lowerStr2) {
    console.log('Strings are equal.');
  } else {
    console.log('Strings are not equal.');
  }
}

console.log('Ex. 8. - Case-Insensitive String Comparison');

// Test cases
areEqualIgnoreCase("Nutrition", "NUTRITION");
areEqualIgnoreCase("JavaScript", "TypeScript");
areEqualIgnoreCase("wAterMeloN", "watermelon");
areEqualIgnoreCase('Coffee', 123);
areEqualIgnoreCase('Persian');

console.log('-------------------------');

/*
9. String Truncation
   - Define a function `truncateString(text, maxLength)` that uses slice() to
     cut the string to `maxLength` characters, then appends "..." if it was too long.
   - Log the final truncated string.
*/

function truncateString(text, maxLength) {
  // Validate the input types
  if (typeof text !== 'string' || typeof maxLength !== 'number') {
    console.log('Invalid input type. Please provide a string and a numeric maximum length.');
    return;
  }

  // Validate the maximum length
  if (!Number.isInteger(maxLength) || maxLength < 0) {
    console.log('Invalid maximum length. Please provide a non-negative integer.');
    return;
  }

  // Truncate text only when necessary
  if (text.length > maxLength) {
    const truncated = text.slice(0, maxLength) + '...';
    console.log(truncated);
  } else {
    console.log(text);
  }
}

console.log('Ex. 9. - String Truncation');

// Turkish and English CTA messages
truncateString("Yeni tariflerimizi keşfedin", 15);
truncateString("Explore all project features", 11);
truncateString("Read more", 20);

// Boundary and invalid input tests
truncateString('Coffee', 6);
truncateString(12345, 3);
truncateString('Learn more', '5');

console.log('-------------------------');

/*
10. Check Even or Odd (if-else)
   - Define a function `evenOrOdd(number)` that:
     - Logs "Even" if the number is even
     - Logs "Odd" if the number is odd
*/

function evenOrOdd(number) {
  // Validate the input type
  if (typeof number !== 'number') {
    console.log('Invalid input type. Please provide a number and try again.');
    return;
  }

  // Ensure the number is an integer
  if (!Number.isInteger(number)) {
    console.log('Invalid input. Please provide an integer without decimal places.');
    return;
  }

  // Check whether the number is even or odd
  if (number % 2 === 0) {
    console.log('Even');
  } else {
    console.log('Odd');
  }
}

console.log('Ex. 10. - Even or Odd');

// Test cases
evenOrOdd(12);
evenOrOdd(7);
evenOrOdd(-5);
evenOrOdd(0);
evenOrOdd(2.5);
evenOrOdd('10');
evenOrOdd();

console.log('-------------------------'); 

/*
11. URL Protocol Checker
   - Define a function `checkProtocol(url)` that converts the URL to lowercase
     and checks if it starts with "https" using .startsWith().
   - Log "Secure connection" if true, otherwise "Unsecure connection".
*/
function checkProtocol(url) {
  // Validate the input type
  if (typeof url !== 'string') {
    console.log('Invalid input type. Please provide a URL as a string and try again.');
    return;
  }

  // Normalize the URL
  const lowerUrl = url.toLowerCase();

  // Check the URL protocol
  if (lowerUrl.startsWith('https')) {
    console.log('Secure connection');
  } else {
    console.log('Unsecure connection');
  }
}

console.log('Ex. 11. - URL Protocol Checker');

// Test cases
checkProtocol("https://freecodecamp.com");
checkProtocol("HTTP://hacettepe.example.com");
checkProtocol("HTTPS://developer.chrome.org");
checkProtocol(12345);
checkProtocol();

console.log('-------------------------');

/*
12. Switch: Day of the Week
   - Define a function `getDayOfWeek(num)` that uses a switch statement:
     1 -> "Monday"
     2 -> "Tuesday"
     ...
     7 -> "Sunday"
     - Log the matched day or "Invalid day" if out of range.
*/

function getDayOfWeek(num) {
  // Validate the input type
  if (typeof num !== 'number') {
    console.log('Invalid input type. Please provide a number and try again.');
    return;
  }

  // Match the number to a weekday
  switch (num) {
    case 1:
      console.log('Monday');
      break;
    case 2:
      console.log('Tuesday');
      break;
    case 3:
      console.log('Wednesday');
      break;
    case 4:
      console.log('Thursday');
      break;
    case 5:
      console.log('Friday');
      break;
    case 6:
      console.log('Saturday');
      break;
    case 7:
      console.log('Sunday');
      break;
    default:
      console.log('Invalid day');
  }
}

console.log('Ex. 12. - Day of the Week');

// Valid input tests
getDayOfWeek(2);
getDayOfWeek(1);
getDayOfWeek(7);

// Out-of-range tests
getDayOfWeek(0);
getDayOfWeek(8);

// Non-integer test
getDayOfWeek(2.5);

// Invalid input type test
getDayOfWeek('3');

// Missing argument test
getDayOfWeek();

console.log('-------------------------');

// value == value
/// value and type === value and type

/*
13. Repeat a String
   - Define a function `repeatWord(word, times)` that uses the .repeat() method
     to repeat `word` `times` times.
   - Log the repeated result.
*/

function repeatWord(word, times) {
  // Validate the input types
  if (typeof word !== 'string' || typeof times !== 'number') {
    console.log('Invalid input type. Please provide a string and a number.');
    return;
  }

  // Validate the repeat count
  if (!Number.isInteger(times) || times < 0) {
    console.log('Invalid repeat count. Please provide a non-negative integer.');
    return;
  }

  // Repeat the word and display the result
  const result = word.repeat(times);
  console.log(result);
}

console.log('Ex. 13. - Repeat Word');

// Valid input tests
repeatWord("LATTE ", 3);
repeatWord("JavaScript ", 2);
repeatWord("avocado ", 4);

// Boundary value tests
repeatWord('Coffee', 0);
repeatWord('Developer', 1);

// Invalid repeat count tests
repeatWord('Recipe', -2);
repeatWord('HTML', 2.5);

// Invalid input type tests
repeatWord(123, 3);
repeatWord('CSS', '3');

// Missing argument tests
repeatWord('GitHub');
repeatWord();

console.log('-------------------------');

/*
14. Replace Substring
   - Define a function `censorWord(sentence, target)` that replaces `target`
     with "****" (use .replaceAll() or multiple .replace()).
   - Log the censored sentence.
*/

function censorWord(sentence, target) {
  // Validate the input types
  if (typeof sentence !== 'string' || typeof target !== 'string') {
    console.log('Invalid input type. Both sentence and target must be strings.');
    return;
  }

  // Prevent empty or whitespace-only targets
  if (target.trim() === '') {
    console.log('Invalid target. The target word cannot be empty.');
    return;
  }

  // Replace all matching occurrences
  const result = sentence.replaceAll(target, '****');
  console.log(result);
}

console.log('Ex. 14. - Censor Word');

// Valid input tests
censorWord("Coffee latte and coffee cake", "coffee");
censorWord("Learn HTML, practice HTML", "HTML");

// Case sensitivity test
censorWord('Latte latte LATTE', 'latte');

// No-match test
censorWord('Avocado salad', 'coffee');

// Empty sentence test
censorWord('', 'coffee');

// Invalid target tests
censorWord('Recipe', '');
censorWord('JavaScript', '   ');

// Invalid input type tests
censorWord(123, 'coffee');
censorWord('HTML', 123);

// Missing argument tests
censorWord('GitHub');
censorWord();

console.log('-------------------------');

/*
15. Check First Character (if-else)
   - Define a function `startsWithA(str)` that checks if the string starts with 'A'
     (use .charAt(0) or [0]).
   - Log "Starts with A" or "Does not start with A".
*/

function startsWithA(str) {
  // Validate the input type
  if (typeof str !== 'string') {
    console.log('Invalid input type. Please provide a string.');
    return;
  }

  // Check the first character (case-sensitive)
  if (str.charAt(0) === 'A') {
    console.log('Starts with A');
  } else {
    console.log('Does not start with A');
  }
}

console.log('Ex. 15. - Starts With A');

// Valid input tests
startsWithA("Avocado");
startsWithA("Application");
startsWithA("Latte");

// Case sensitivity tests
startsWithA('avocado');
startsWithA('APPLE');

// Edge case tests
startsWithA('');
startsWithA('A');
startsWithA(' Apple');

// Invalid input type tests
startsWithA(123);
startsWithA(null);

// Missing argument test
startsWithA();

console.log('-------------------------');

/*
16. Slice Last N Characters
   - Define a function `sliceLastN(text, n)` that uses .slice(-n) to extract
     the last `n` characters of `text`.
   - Log the result.
*/

function sliceLastN(text, n) {
  // Validate the input types
  if (typeof text !== 'string' || typeof n !== 'number') {
    console.log('Invalid input type. Please provide a string and a number.');
    return;
  }

  // Validate the character count
  if (!Number.isInteger(n) || n < 0) {
    console.log('Invalid character count. Please provide a non-negative integer.');
    return;
  }

  // Handle zero separately because slice(-0) returns the entire string
  if (n === 0) {
    console.log('');
    return;
  }

  // Extract the last n characters
  const result = text.slice(-n);
  console.log(result);
}

console.log('Ex. 16. - Slice Last N');

// Valid input tests
sliceLastN("Gaziantep", 3);
sliceLastN("Phılıps", 4);
sliceLastN("toyotacorolla", 5);

// Boundary value tests
sliceLastN('Coffee', 0);
sliceLastN('Coffee', 1);
sliceLastN('Coffee', 6);

// Edge case tests
sliceLastN('HTML', 10);
sliceLastN('', 3);

// Invalid character count tests
sliceLastN('Recipe', -2);
sliceLastN('CSS', 2.5);

// Invalid input type tests
sliceLastN(123, 2);
sliceLastN('GitHub', '3');

// Missing argument tests
sliceLastN('Developer');
sliceLastN();

console.log('-------------------------');

/*
17. Switch: Grade Checker
   - Define a function `gradeChecker(score)` that uses a switch (or if-else chain):
     90+ -> "A"
     80-89 -> "B"
     70-79 -> "C"
     60-69 -> "D"
     below 60 -> "F"
   - Log the grade.
*/

function gradeChecker(score) {
  // Validate the numeric input
  if (typeof score !== 'number' || !Number.isFinite(score)) {
    console.log('Invalid input. Please provide a finite numeric score.');
    return;
  }

  // Validate the permitted score range
  if (score < 0 || score > 100) {
    console.log('Invalid score. Please enter a value between 0 and 100.');
    return;
  }

  // Assign a grade based on the score
  if (score >= 90) {
    console.log('A');
  } else if (score >= 80) {
    console.log('B');
  } else if (score >= 70) {
    console.log('C');
  } else if (score >= 60) {
    console.log('D');
  } else {
    console.log('F');
  }
}

console.log('Ex. 17. - Grade Checker');

// Valid input tests
gradeChecker(95);
gradeChecker(85);
gradeChecker(75);
gradeChecker(65);
gradeChecker(45);

// Boundary value tests
gradeChecker(100);
gradeChecker(90);
gradeChecker(89);
gradeChecker(80);
gradeChecker(79);
gradeChecker(70);
gradeChecker(69);
gradeChecker(60);
gradeChecker(59);
gradeChecker(0);

// Decimal score test
gradeChecker(89.5);

// Out-of-range tests
gradeChecker(-5);
gradeChecker(105);

// Invalid numeric value tests
gradeChecker(NaN);
gradeChecker(Infinity);

// Invalid input type tests
gradeChecker('85');
gradeChecker(null);

// Missing argument test
gradeChecker();

console.log('-------------------------');

/*
18. Character Replacement
   - Define a function `replaceCharacter(str, oldChar, newChar)` that uses .replaceAll()
     (or a loop) to swap all occurrences of oldChar with newChar.
   - Log the result.
*/

function replaceCharacter(str, oldChar, newChar) {
  // Validate input types
  if (typeof str !== 'string' || typeof oldChar !== 'string' || typeof newChar !== 'string') {
    console.log('Invalid input type. All arguments must be strings.');
    return;
  }

  // Validate single-character arguments
  if (oldChar.length !== 1 || newChar.length !== 1) {
    console.log('Invalid character length. Please provide exactly one character for each replacement argument.');
    return;
  }

  // Replace all occurrences of the specified character
  const result = str.replaceAll(oldChar, newChar);
  console.log(result);
}

console.log('Ex. 18. - Character Replacement');

// Valid input tests
replaceCharacter('coffee_latte', '_', '-');
replaceCharacter('JavaScript', 'a', 'A');
replaceCharacter('pineapple', 'p', '*');
replaceCharacter('HTML2026', '2', 'X');
replaceCharacter('banana', 'a', 'o');

// Case-sensitive replacement test
replaceCharacter('Latte latte LATTE', 'L', 'C');

// No-match test
replaceCharacter('Avocado', 'z', 'x');

// Edge case tests
replaceCharacter('', 'a', 'b');
replaceCharacter('A', 'A', 'B');
replaceCharacter('Coffee', 'f', 'f');

// Invalid character length tests
replaceCharacter('Recipe', '', 'x');
replaceCharacter('JavaScript', 'a', 'XY');
replaceCharacter('Developer', 'ev', 'x');

// Invalid input type tests
replaceCharacter(123, '1', 'x');
replaceCharacter('HTML', 1, 'x');
replaceCharacter('CSS', 'S', 2);

// Missing argument tests
replaceCharacter('GitHub', 'G');
replaceCharacter();

console.log('-------------------------');

/*
19. Capitalize First Letter
   - Define a function `capitalizeFirst(text)` that:
     - Uses charAt(0) (or [0]) and toUpperCase() for the first character
     - Uses slice(1) for the rest of the string (unchanged)
     - Returns or logs the combined result
   - Example: "hello world" -> "Hello world"
   - Log the result for at least two different strings.
*/

function capitalizeFirst(text) {
  // Validate the input type
  if (typeof text !== 'string') {
    console.log('Invalid input type. Please provide a string.');
    return;
  }

  // Capitalize the first character
  const firstLetter = text.charAt(0).toUpperCase();

  // Preserve the remaining characters
  const remainingText = text.slice(1);

  // Combine both parts
  const result = firstLetter + remainingText;
  console.log(result);
}

console.log('Ex. 19. - Capitalize First Letter');

// Valid input tests
capitalizeFirst("learning JavaScript");
capitalizeFirst("pineapple smoothie");
capitalizeFirst("coffee latte");
capitalizeFirst("frontend developer");

// Case preservation tests
capitalizeFirst('jAVASCRIPT');
capitalizeFirst('Coffee Latte');

// Edge case tests
capitalizeFirst('');
capitalizeFirst('a');
capitalizeFirst('123abc');
capitalizeFirst(' hello');

// Invalid input type tests
capitalizeFirst(123);
capitalizeFirst(null);
capitalizeFirst(true);

// Missing argument test
capitalizeFirst();

console.log('-------------------------');

/*
20. Switch: Traffic Light
   - Define a function `trafficLight(color)` that uses a switch statement:
     - "red" -> log: "Stop"
     - "yellow" -> log: "Caution"
     - "green" -> log: "Go"
     - anything else -> "Invalid color"
*/

function trafficLight(color) {
  // Validate the input type
  if (typeof color !== 'string') {
    console.log('Invalid input type. Please provide a color name as a string.');
    return;
  }

  // Normalize the color name
  const normalizedColor = color.toLowerCase();

  // Determine the traffic light message
  switch (normalizedColor) {
    case 'red':
      console.log('Stop');
      break;
    case 'yellow':
      console.log('Caution');
      break;
    case 'green':
      console.log('Go');
      break;
    default:
      console.log('Invalid color');
  }
}

console.log('Ex. 20. - Traffic Light');

// Valid input tests
trafficLight('red');
trafficLight('yellow');
trafficLight('green');

// Case-insensitive tests
trafficLight("RED");
trafficLight("Yellow");
trafficLight("GrEeN");

// Invalid color tests
trafficLight('purple');
trafficLight('blue');

// Edge case tests
trafficLight('');
trafficLight(' red ');

// Invalid input type tests
trafficLight(123);
trafficLight(null);
trafficLight(true);

// Missing argument test
trafficLight();

console.log('-------------------------');

/*
21. Check String Length (if-else)
   - Define a function `isLongString(str)` that checks if the string length
     is more than 10.
   - Log "Long string" or "Short string".
*/

function isLongString(str) {
  // Validate the input type
  if (typeof str !== 'string') {
    console.log('Invalid input type. Please provide a string.');
    return;
  }

  // Classify the string based on its length
  if (str.length > 10) {
    console.log('Long string');
  } else {
    console.log('Short string');
  }
}

console.log('Ex. 21. - Check String Length');

// Valid input tests
isLongString("Pineapple smoothie");
isLongString("Software developer");
isLongString("coffee");
isLongString("Avocado ");

// Boundary value tests
isLongString('Pineapple'); // 9 characters
isLongString('JavaScript'); // 10 characters
isLongString('CoffeeLatte'); // 11 characters

// Edge case tests
isLongString('');
isLongString('A');
isLongString('           ');

// Invalid input type tests
isLongString(123);
isLongString(null);
isLongString(true);

// Missing argument test
isLongString();

console.log('-------------------------');

/*
22. Convert to Lowercase Then Check
   - Define a function `isSpam(text)` that converts the text to lowercase
     and checks if it includes "spam".
   - If it does, log "This text is spam."
   - Otherwise, log "This text is not spam."
*/

function isSpam(text) {
  // Validate the input type
  if (typeof text !== 'string') {
    console.log('Invalid input type. Please provide a string.');
    return;
  }

  // Normalize the text
  const lowerText = text.toLowerCase();

  // Check whether the text contains the keyword
  if (lowerText.includes('spam')) {
    console.log('This text is spam.');
  } else {
    console.log('This text is not spam.');
  }
}

console.log('Ex. 22. - Spam Detection');

// Valid input tests
isSpam("Warning: spam email");
isSpam("New JavaScript lesson");
isSpam("Fresh avocado recipe");
isSpam("Coffee shop newsletter");

// Case-insensitive tests
isSpam('SPAM message');
isSpam('Possible SpAm email');

// Substring matching tests
isSpam('spam');
isSpam('spammer');
isSpam('Anti-spam filter');

// Edge case tests
isSpam('');
isSpam('   ');
isSpam('s p a m');

// Invalid input type tests
isSpam(123);
isSpam(null);
isSpam(true);

// Missing argument test
isSpam();

console.log('-------------------------');

/*
23. Two-Part Initials
   - Define a function `getTwoPartInitials(fullName)` for names with exactly two words
     separated by one space (e.g. "John Doe").
   - Use split(" ") once, then charAt(0) on each part (index 0 and 1 only).
   - Uppercase each letter and log in the form "J.D."
   - Do not use loops; assume exactly two words.
*/

function getTwoPartInitials(fullName) {
  // Validate the input type
  if (typeof fullName !== 'string') {
    console.log('Invalid input type. Please provide a full name as a string and try again.');
    return;
  }

  // Split the full name into two parts
  const parts = fullName.split(' ');

  // Validate the name format
  if (parts.length !== 2 || parts[0] === '' || parts[1] === '') {
    console.log('Invalid name format. Please enter exactly two words separated by a single space and try again.');
    return;
  }

  // Extract and capitalize both initials
  const firstInitial = parts[0].charAt(0).toUpperCase();
  const secondInitial = parts[1].charAt(0).toUpperCase();

  // Format the initials
  const result = `${firstInitial}.${secondInitial}.`;
  console.log(result);
}

console.log('Ex. 23. - Two-Part Initials');

// Valid input tests
getTwoPartInitials("Ocean Soft");
getTwoPartInitials("Sule Oztemiz");
getTwoPartInitials("Anna Atalay");
getTwoPartInitials("Karin Atalay");

// Case normalization tests
getTwoPartInitials('anna atalay');
getTwoPartInitials('oCEAN sOFT');
getTwoPartInitials('SULE OZTEMIZ');
getTwoPartInitials('kArIn aTaLaY');

// Boundary value tests
getTwoPartInitials('s o');
getTwoPartInitials('a a');

// Invalid name format tests
getTwoPartInitials('Anna');                 // Single word
getTwoPartInitials('Emine Sule Oztemiz');   // Three words
getTwoPartInitials('Karin  Atalay');        // Double space
getTwoPartInitials(' Ocean Soft');         // Leading space
getTwoPartInitials('Sule Oztemiz ');        // Trailing space
getTwoPartInitials('AnnaAtalay');           // Missing separator
getTwoPartInitials('');                    // Empty string
getTwoPartInitials(' ');                   // Space only

// Invalid input type tests
getTwoPartInitials(123);
getTwoPartInitials(null);
getTwoPartInitials(true);

// Missing argument test
getTwoPartInitials();

console.log('-------------------------');

/*
24. Switch: Month to Season
   - Define a function `getSeason(monthNum)` (1-12). Use switch or if-else:
     - 12, 1, 2  -> "Winter"
     - 3, 4, 5   -> "Spring"
     - 6, 7, 8   -> "Summer"
     - 9, 10, 11 -> "Autumn"
   - Log the season or "Invalid month" if out of range.
*/

function getSeason(monthNum) {
  // Validate the input type
  if (typeof monthNum !== 'number') {
    console.log('Invalid input type. Please provide a numeric month between 1 and 12.');
    return;
  }

  // Group months by season
  switch (monthNum) {
    case 12:
    case 1:
    case 2:
      console.log('Winter');
      break;
    case 3:
    case 4:
    case 5:
      console.log('Spring');
      break;
    case 6:
    case 7:
    case 8:
      console.log('Summer');
      break;
    case 9:
    case 10:
    case 11:
      console.log('Autumn');
      break;
    default:
      console.log('Invalid month');
  }
}

console.log('Ex. 24. - Month to Season');

// Seasonal input tests
getSeason(1); // Winter - Hot cinnamon latte
getSeason(2);
getSeason(12);
getSeason(3); // Spring - Strawberry smoothie
getSeason(4);
getSeason(5);
getSeason(6); // Summer - Iced latte
getSeason(7);
getSeason(8);
getSeason(9); // Autumn - Pumpkin spice latte
getSeason(10);
getSeason(11);

// Boundary and out-of-range tests
getSeason(0);
getSeason(13);
getSeason(-1);

// Non-integer tests
getSeason(2.5);
getSeason(11.9);

// Invalid numeric value tests
getSeason(NaN);
getSeason(Infinity);

// Invalid input type tests
getSeason('12');
getSeason("December");
getSeason("Iced latte");
getSeason("Strawberry season");
getSeason('four');
getSeason(null);
getSeason(true);

// Missing argument test
getSeason();

console.log('-------------------------');

/*
25. Check If String Contains Number
   - Define a function `containsNumber(str)` that uses a string method such as
     .match(/\d/) or a similar check for any digit (no loops).
   - If a digit is found, log: "Contains number"
   - Otherwise, log: "No number found"
   - Test with strings like "hello", "room 5", and "abc123".
*/

function containsNumber(str) {
  // Validate the input type
  if (typeof str !== 'string') {
    console.log('Invalid input type. Please provide text as a string and try again.');
    return;
  }

  // Search for a digit using a regular expression
  const result = str.match(/\d/);

  // Evaluate the matching result
  if (result) {
    console.log('Contains number');
  } else {
    console.log('No number found');
  }
}

console.log('Ex. 25. - Check If String Contains Number');

// Valid input tests
containsNumber("Latte 240 TL");
containsNumber("Avocado salad");
containsNumber("HTML5");
containsNumber("Vitamin B12");
containsNumber("Cappuccino");

// Digit position tests
containsNumber("2 cups of espresso");
containsNumber("Vitamin B12 complex");
containsNumber("newyear2027");

// Edge case tests
containsNumber("");
containsNumber("   ");
containsNumber("0");
containsNumber("-5");
containsNumber("3.5");
containsNumber("Matcha 007");

// No-digit and misleading text tests
containsNumber("Two cups of coffee");
containsNumber("Zero sugar");
containsNumber("Coffee @ home");
containsNumber("One avocado");

// Invalid input type tests
containsNumber(240);
containsNumber(3.5);
containsNumber(null);
containsNumber(true);

// Missing argument test
containsNumber();

console.log('-------------------------');

/*
26. Pad a String
   - Define a function `padString(str, maxLength)` that if str.length < maxLength,
     uses .padEnd() or .padStart() to make the string reach maxLength with '*'.
   - Log the padded string.
*/

function padString(str, maxLength) {
  // Validate the input types
  if (typeof str !== 'string' || typeof maxLength !== 'number') {
    console.log('Invalid input type. Please provide a string and a numeric target length.');
    return;
  }

  // Validate the target length
  if (!Number.isInteger(maxLength) || maxLength < 0) {
    console.log('Invalid target length. Please provide a non-negative integer.');
    return;
  }

  // Pad the string only when necessary
  if (str.length < maxLength) {
    const result = str.padEnd(maxLength, '*');
    console.log(result);
  } else {
    console.log(str);
  }
}

console.log('Ex. 26. - Pad a String');

// Valid padding tests
padString("Latte", 10);
padString("Cappuccino", 15);
padString("Avocado", 12);
padString("JavaScript", 14);

// Boundary value tests
padString("Espresso", 8);
padString("Matcha", 7);
padString("Mocha", 0);

// Already long enough tests
padString("Caramel macchiato", 5);
padString("Pineapple smoothie", 10);

// Edge case tests
padString("", 5);
padString("", 0);
padString("*Latte*", 10);
padString("  Coffee  ", 12);

// Invalid target length tests
padString("Latte", -2);
padString("Cappuccino", 2.5);

// Invalid numeric value tests
padString("Espresso", NaN);
padString("Espresso", Infinity);

// Invalid input type tests
padString(240, 10);
padString("Espresso", "five");
padString(null, 8);

// Missing argument tests
padString("Mocha");
padString();

console.log('-------------------------');

/*
27. If-Else: Voting Eligibility
   - Define a function `canVote(age)` that logs:
     - "Can vote" if age >= 18
     - "Too young to vote" otherwise
*/

function canVote(age) {
  // Validate the input type
  if (typeof age !== 'number') {
    console.log('Invalid input type. Please provide age as a number.');
    return;
  }

  // Validate the age value
  if (!Number.isInteger(age) || age < 0) {
    console.log('Invalid age. Please provide a non-negative integer and try again.');
    return;
  }

  // Check voting eligibility
  if (age >= 18) {
    console.log('Can vote');
  } else {
    console.log('Too young to vote');
  }
}

console.log('Ex. 27. - Voting Eligibility');

// Eligible age tests
canVote(21);
canVote(27);
canVote(45);
canVote(65);

// Underage tests
canVote(7);
canVote(15);
canVote(16);

// Boundary value tests
canVote(17);
canVote(18);
canVote(19);

// Edge case tests
canVote(0);
canVote(1);
canVote(100);

// Invalid age value tests
canVote(-1);
canVote(-18);
canVote(17.5);
canVote(18.5);
canVote(NaN);
canVote(Infinity);

// Invalid input type tests
canVote("18");
canVote("eighteen");
canVote("Coffee latte");
canVote(null);
canVote(true);

// Missing argument test
canVote();

console.log('-------------------------');

/*
28. Reverse a String
   - Define a function `reverseString(text)` that reverses the entire string using
     split(""), reverse(), and join("") (no for/while loops).
   - Log the result.
   - Example: "hello" -> "olleh"
*/

function reverseString(text) {
  // Validate the input type
  if (typeof text !== 'string') {
    console.log('Invalid input type. Please provide text as a string and try again.');
    return;
  }

  // Reverse the string without using loops
  const result = text.split('').reverse().join('');
  console.log(result);
}

console.log('Ex. 28. - Reverse a String');

// Valid input tests
reverseString("Cappuccino");
reverseString("Pineapple");
reverseString("JavaScript");
reverseString("Caramel macchiato");

// Case sensitivity tests
reverseString("LaTTe");
reverseString("HTML");
reverseString("iced Mocha");

// Special character and numeric string tests
reverseString("Coffee@Home");
reverseString("NewYear2027");
reverseString("HTML5");
reverseString("240");

// Palindrome tests
reverseString("radar");
reverseString("level");
reverseString("madam");

// Edge case tests
reverseString("");
reverseString("A");
reverseString(" ");
reverseString("  Latte  ");
reverseString("***");

// Invalid input type tests
reverseString(240);
reverseString(3.5);
reverseString(null);
reverseString(true);

// Missing argument test
reverseString();

console.log('-------------------------');

/*
29. Check Substring Position
   - Define a function `findWordPosition(sentence, word)` that uses .indexOf(word)
     to find the starting index. If not found, return -1.
   - Log the index or log "Not found" if it's -1.
*/

function findWordPosition(sentence, word) {
  // Validate the input types
  if (typeof sentence !== 'string' || typeof word !== 'string') {
    console.log('Invalid input type. Please provide both arguments as strings.');
    return;
  }

  // Reject empty or whitespace-only search words
  if (word.trim() === '') {
    console.log('Invalid search word. Please enter a non-empty string and try again.');
    return;
  }

  // Find the first matching position
  const index = sentence.indexOf(word);

  // Handle missing matches
  if (index === -1) {
    console.log('Not found');
    return -1;
  }

  // Display the matching index
  console.log(index);
  return index;
}

console.log('Ex. 29. - Find Word Position');

// Valid search tests
findWordPosition("I love iced latte", "iced");
findWordPosition("Avocado smoothie recipe", "smoothie");
findWordPosition("Learning JavaScript every day", "JavaScript");

// Boundary position tests
findWordPosition("Cappuccino with cinnamon", "Cappuccino");
findWordPosition("Fresh pineapple", "pineapple");
findWordPosition("Espresso", "Espresso");

// Case sensitivity tests
findWordPosition("Matcha Latte", "latte");
findWordPosition("Matcha Latte", "Latte");

// Repeated and partial match tests
findWordPosition("Latte Latte Latte", "Latte");
findWordPosition("Pineapple smoothie", "apple");
findWordPosition("JavaScript JavaScript", "Script");

// No-match tests
findWordPosition("Avocado salad", "Chocolate");
findWordPosition("HTML and CSS", "Python");
findWordPosition("", "Coffee");

// Invalid search word tests
findWordPosition("Caramel macchiato", "");
findWordPosition("Espresso", "   ");

// Invalid input type tests
findWordPosition(240, "Latte");
findWordPosition("Recipe2027", 2027);
findWordPosition(null, "JavaScript");
findWordPosition(true, false);

// Missing argument tests
findWordPosition("Latte");
findWordPosition();

console.log('-------------------------');

/*
30. Switch: Simple Calculator
   - Define a function `calculate(a, operator, b)` that uses switch to handle:
     - "+" -> a + b
     - "-" -> a - b
     - "*" -> a * b
     - "/" -> a / b
     - Otherwise -> "Invalid operator"
   - Log the result.
*/

function calculate(a, operator, b) {
  // Validate the input types
  if (typeof a !== 'number' || typeof b !== 'number' || typeof operator !== 'string') {
    console.log('Invalid input type. Please provide two numbers and a string operator.');
    return;
  }

  // Reject NaN and Infinity
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    console.log('Invalid numeric value. Please provide finite numbers.');
    return;
  }

  // Perform the selected arithmetic operation
  switch (operator) {
    case '+':
      console.log(a + b);
      break;

    case '-':
      console.log(a - b);
      break;

    case '*':
      console.log(a * b);
      break;

    case '/':
      // Prevent division by zero
      if (b === 0) {
        console.log('Cannot divide by zero. Please provide a non-zero divisor.');
        return;
      }
      console.log(a / b);
      break;

    default:
      console.log('Invalid operator');
  }
}

console.log('Ex. 30. - Simple Calculator');

// Valid arithmetic tests
calculate(240, "+", 180); // Latte and cappuccino prices
calculate(500, "-", 150); // Remaining shopping budget
calculate(240, "*", 2); // Two iced lattes
calculate(500, "/", 4); // Divide recipe ingredients into four portions

// Decimal and negative number tests
calculate(2.5, "*", 3); // Recipe measurements
calculate(1.5, "+", 2.75); // Ingredient measurements
calculate(-5, "+", 10); // Temperature change
calculate(-20, "/", 4); // Negative division

// Zero and boundary tests
calculate(0, "+", 0); // Zero addition
calculate(240, "*", 0); // No coffee orders
calculate(0, "/", 5); // Zero numerator
calculate(240, "/", 0); // Zero divisor
calculate(0, "/", 0); // Both operands are zero

// Invalid operator tests
calculate(240, '%', 2);
calculate(500, '**', 2);
calculate(240, "plus", 180);
calculate(240, "multiply", 2);
calculate(240, '', 2);

// Invalid numeric value tests
calculate(NaN, '+', 10);
calculate(240, '*', Infinity);
calculate(-Infinity, '/', 2);

// Invalid input type tests
calculate('240', '+', 180);
calculate("Latte", '+', 180);
calculate(240, '*', "two");
calculate(240, 2, 180);
calculate(null, '+', 10);
calculate(true, '*', 2);

// Missing argument tests
calculate(240, '+');
calculate(240);
calculate();

console.log('-------------------------');