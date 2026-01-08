export function detectCameroonOperator(phoneNumber: string) {
  let digits = phoneNumber.replace(/\D/g, "");
  digits = digits.replace("+237", "");
  digits = digits.replace("237", "");

  const mtnPrefixes = [
    "650",
    "651",
    "652",
    "653",
    "654",
    "67",
    "680",
    "681",
    "682",
    "683",
  ];

  const orangePrefixes = [
    "640",
    "655",
    "656",
    "657",
    "658",
    "6590",
    "6591",
    "6592",
    "6593",
    "6594",
    "6595",
    "686",
    "687",
    "688",
    "689",
    "69",
  ];

  for (const prefix of mtnPrefixes) {
    if (digits.startsWith(prefix)) {
      return "MOMO";
    }
  }

  for (const prefix of orangePrefixes) {
    if (digits.startsWith(prefix)) {
      return "OM";
    }
  }

  return null;
}
