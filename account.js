

let balance = 0;

export function deposit(amount) {

  balance += amount;
  return balance;
}

export function withdraw(amount) {
  if (amount > balance) {
    throw new Error('Insufficient funds');
  }
  balance -= amount;
  return balance;
}

export function getBalance() {
  return balance;
}
