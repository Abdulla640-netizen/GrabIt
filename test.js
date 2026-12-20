function sum(a, b) {
  return a + b
}

const result = sum(2, 3)

if (result !== 6) {
  throw new Error("Ожидалось 6, а получили:  " + result);
}

console.log("Все тесты пройдены!!")