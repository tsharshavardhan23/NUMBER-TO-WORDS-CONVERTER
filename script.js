function playSound() {

  document
    .getElementById("clickSound")
    .play();
}

/* Convert Number */
function convertNumber() {

  playSound();

  let num =
    document.getElementById("numberInput").value;

  if (num === "") {

    document.getElementById("result").innerHTML =
      "Please enter a number";

    return;
  }

  num = parseInt(num);

  if (num === 0) {

    document.getElementById("result").innerHTML =
      "Zero";

    return;
  }

  if (num < 0 || num > 999999) {

    document.getElementById("result").innerHTML =
      "Enter number between 0 and 999999";

    return;
  }

  const ones = [

    "",

    "One",
    "Two",
    "Three",
    "Four",
    "Five",

    "Six",
    "Seven",
    "Eight",
    "Nine",

    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",

    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen"
  ];

  const tens = [

    "",
    "",

    "Twenty",
    "Thirty",
    "Forty",

    "Fifty",
    "Sixty",
    "Seventy",

    "Eighty",
    "Ninety"
  ];

  function convertToWords(n) {

    let word = "";

    /* Lakhs */
    if (n >= 100000) {

      word +=
        ones[Math.floor(n / 100000)] +
        " Hundred ";

      n = n % 100000;
    }

    /* Thousands */
    if (n >= 1000) {

      let thousands =
        Math.floor(n / 1000);

      if (thousands < 20) {

        word +=
          ones[thousands] +
          " Thousand ";
      }

      else {

        word +=
          tens[Math.floor(thousands / 10)] +
          " ";

        if (thousands % 10 !== 0) {

          word +=
            ones[thousands % 10] +
            " ";
        }

        word += "Thousand ";
      }

      n = n % 1000;
    }

    /* Hundreds */
    if (n >= 100) {

      word +=
        ones[Math.floor(n / 100)] +
        " Hundred ";

      n = n % 100;
    }

    /* Tens */
    if (n >= 20) {

      word +=
        tens[Math.floor(n / 10)] +
        " ";

      n = n % 10;
    }

    /* Ones */
    if (n > 0) {

      word +=
        ones[n] +
        " ";
    }

    return word.trim();
  }

  document.getElementById("result").innerHTML =
    convertToWords(num);
}

/* Copy Output */
function copyText() {

  playSound();

  let text =
    document.getElementById("result").innerText;

  navigator.clipboard.writeText(text);

  alert("Output copied successfully!");
}

/* Dark / Light Mode */
function toggleMode() {

  playSound();

  document.body
    .classList
    .toggle("light-mode");
}