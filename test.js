function sum(a, b) {
  return a + b
}

const result = sum(2, 3)

if (result !== 5) {
  throw new Error("Ожидалось 5, а получили:  " + result);
}

console.log("Все тесты пройдены!!!")