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

/*
12. Switch: Day of the Week
   - Define a function `getDayOfWeek(num)` that uses a switch statement:
     1 -> "Monday"
     2 -> "Tuesday"
     ...
     7 -> "Sunday"
     - Log the matched day or "Invalid day" if out of range.
*/

// value == value
/// value and type === value and type

/*
13. Repeat a String
   - Define a function `repeatWord(word, times)` that uses the .repeat() method
     to repeat `word` `times` times.
   - Log the repeated result.
*/

/*
14. Replace Substring
   - Define a function `censorWord(sentence, target)` that replaces `target`
     with "****" (use .replaceAll() or multiple .replace()).
   - Log the censored sentence.
*/

/*
15. Check First Character (if-else)
   - Define a function `startsWithA(str)` that checks if the string starts with 'A'
     (use .charAt(0) or [0]).
   - Log "Starts with A" or "Does not start with A".
*/

/*
16. Slice Last N Characters
   - Define a function `sliceLastN(text, n)` that uses .slice(-n) to extract
     the last `n` characters of `text`.
   - Log the result.
*/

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

/*
18. Character Replacement
   - Define a function `replaceCharacter(str, oldChar, newChar)` that uses .replaceAll()
     (or a loop) to swap all occurrences of oldChar with newChar.
   - Log the result.
*/

/*
19. Capitalize First Letter
   - Define a function `capitalizeFirst(text)` that:
     - Uses charAt(0) (or [0]) and toUpperCase() for the first character
     - Uses slice(1) for the rest of the string (unchanged)
     - Returns or logs the combined result
   - Example: "hello world" -> "Hello world"
   - Log the result for at least two different strings.
*/

/*
20. Switch: Traffic Light
   - Define a function `trafficLight(color)` that uses a switch statement:
     - "red" -> log: "Stop"
     - "yellow" -> log: "Caution"
     - "green" -> log: "Go"
     - anything else -> "Invalid color"
*/

/*
21. Check String Length (if-else)
   - Define a function `isLongString(str)` that checks if the string length
     is more than 10.
   - Log "Long string" or "Short string".
*/

/*
22. Convert to Lowercase Then Check
   - Define a function `isSpam(text)` that converts the text to lowercase
     and checks if it includes "spam".
   - If it does, log "This text is spam."
   - Otherwise, log "This text is not spam."
*/

/*
23. Two-Part Initials
   - Define a function `getTwoPartInitials(fullName)` for names with exactly two words
     separated by one space (e.g. "John Doe").
   - Use split(" ") once, then charAt(0) on each part (index 0 and 1 only).
   - Uppercase each letter and log in the form "J.D."
   - Do not use loops; assume exactly two words.
*/

/*
24. Switch: Month to Season
   - Define a function `getSeason(monthNum)` (1-12). Use switch or if-else:
     - 12, 1, 2  -> "Winter"
     - 3, 4, 5   -> "Spring"
     - 6, 7, 8   -> "Summer"
     - 9, 10, 11 -> "Autumn"
   - Log the season or "Invalid month" if out of range.
*/

/*
25. Check If String Contains Number
   - Define a function `containsNumber(str)` that uses a string method such as
     .match(/\d/) or a similar check for any digit (no loops).
   - If a digit is found, log: "Contains number"
   - Otherwise, log: "No number found"
   - Test with strings like "hello", "room 5", and "abc123".
*/

/*
26. Pad a String
   - Define a function `padString(str, maxLength)` that if str.length < maxLength,
     uses .padEnd() or .padStart() to make the string reach maxLength with '*'.
   - Log the padded string.
*/

/*
27. If-Else: Voting Eligibility
   - Define a function `canVote(age)` that logs:
     - "Can vote" if age >= 18
     - "Too young to vote" otherwise
*/

/*
28. Reverse a String
   - Define a function `reverseString(text)` that reverses the entire string using
     split(""), reverse(), and join("") (no for/while loops).
   - Log the result.
   - Example: "hello" -> "olleh"
*/

/*
29. Check Substring Position
   - Define a function `findWordPosition(sentence, word)` that uses .indexOf(word)
     to find the starting index. If not found, return -1.
   - Log the index or log "Not found" if it's -1.
*/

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