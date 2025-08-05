

let count = parseInt(prompt("چند عدد می‌خواهید وارد کنید؟"));

let sum = 0;

for (let i = 1; i <= count; i++) {
  let num = parseFloat(prompt(`عدد ${i} را وارد کنید:`));
  sum += num;
}

let average = sum / count;


console.log(`میانگین اعداد وارد شده برابر است با: ${average}`);