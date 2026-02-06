import { deposit as accountDeposit, withdraw as accountWithdraw, getBalance as accountGetBalance } from './account.js';

function formatAmount(amount) {
    return Number(amount).toFixed(2);
}

function addTransaction(label, amount) {
    const transactionHistory = document.getElementById('transaction-history');
    const newTransaction = document.createElement('li');

    newTransaction.textContent = `${label}: $${formatAmount(amount)}`;
    transactionHistory.appendChild(newTransaction);
}

function updateBalanceDisplay() {
    const balanceEl = document.getElementById('balance');

    balanceEl.textContent = formatAmount(accountGetBalance());
}

document.addEventListener('DOMContentLoaded', () => {
    updateBalanceDisplay();

    const depositBtn = document.getElementById('deposit-button');
    const withdrawBtn = document.getElementById('withdraw-button');

    depositBtn.addEventListener('click', () => {
        const input = document.getElementById('depositAmount');
        const amount = parseFloat(input.value);

        if (isNaN(amount) || amount <= 0) {
            alert('Enter a valid deposit amount');
            return;
        }
        
        try {
            accountDeposit(amount);
            addTransaction('Deposit', amount);
            updateBalanceDisplay();
            input.value = '';
        } catch (err) {
            alert(err.message);
        }
    });

    withdrawBtn.addEventListener('click', () => {
        const input = document.getElementById('withdrawAmount');
        const amount = parseFloat(input.value);
        if (isNaN(amount) || amount <= 0) {
            alert('Enter a valid withdrawal amount');
            return;
        }
        try {
            accountWithdraw(amount);
            addTransaction('Withdrawal', amount);
            updateBalanceDisplay();
            input.value = '';
        } catch (err) {
            alert(err.message);
        }
    });
});




