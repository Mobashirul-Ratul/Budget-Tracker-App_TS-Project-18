//calculation func///
function getTax(income, taxPer) {
    return income * taxPer;
}
function getNetIncome(income, tax) {
    return income - tax;
}
function getRemainingBalance(netIncome, expense) {
    return netIncome - expense;
}
function getSavings(remainingBal, per) {
    return remainingBal * per;
}
function getIncomeHealth(savings) {
    let finalStaus = '';
    if (savings >= 1000) {
        finalStaus = 'Excellent';
    }
    else if (savings >= 500 && savings <= 999) {
        finalStaus = 'Good';
    }
    else if (savings >= 100 && savings <= 499) {
        finalStaus = 'Needs Improvement';
    }
    else {
        finalStaus = 'Critical';
    }
    return finalStaus;
}
function checkWarning(totalExpense, netIncome) {
    let warningMessage = '';
    if (totalExpense > netIncome) {
        warningMessage = 'Warning: You are spending more than your income!';
    }
    return warningMessage;
}
const div = document.getElementById('display');
function getDisplayIncomeHealth(userBudget) {
    const health = getIncomeHealth(userBudget.savings);
    const warning = checkWarning(userBudget.totalExpense, userBudget.netIncome);
    div.innerHTML = `
  <p>User: ${userBudget.users_name}</p>
  <p>Total income: $${userBudget.income} </p>
  <p>Total expense : $${userBudget.totalExpense}</p>
  <p>Tax Deducted(10%): $${userBudget.tax} </p>
  <p>Net income After Tax : $${userBudget.netIncome} </p>
  <p>Remaining Balance : $${userBudget.remainingBalance}</p>
  <p>Savings (20% of balance): $${userBudget.savings}</p>
  <p>IncomeHealth : ${health}</p>
  <p>${warning}</p>`;
}
const calculation = (userBudget, allinput) => {
    let mainExpense = 0;
    allinput.forEach((e) => {
        mainExpense += +e.value;
    });
    userBudget.totalExpense = mainExpense;
    userBudget.tax = getTax(userBudget.income, 0.1);
    userBudget.netIncome = getNetIncome(userBudget.income, userBudget.tax);
    userBudget.remainingBalance = getRemainingBalance(userBudget.netIncome, userBudget.totalExpense);
    userBudget.savings = getSavings(userBudget.remainingBalance, 0.2);
};
const runBudgetTracker = () => {
    const user_name = document.getElementById('user_name');
    const income = document.getElementById('income');
    const NumberOfExpenses = document.getElementById('NumberOfExpenses');
    const result = document.getElementById('result');
    const startBudgetbtn = document.getElementById('startBudgetbtn');
    startBudgetbtn.addEventListener(`click`, () => {
        const userBudget = {
            users_name: user_name.value,
            income: income.value,
            totalExpense: 0,
            tax: 0,
            netIncome: 0,
            remainingBalance: 0,
            savings: 0,
            incomeHealth: 0,
        };
        let len = NumberOfExpenses.value;
        for (let i = 1; i <= +len; i++) {
            const label = document.createElement('label');
            const input = document.createElement('input');
            const br = document.createElement('br');
            const lab = result.appendChild(label);
            lab.innerHTML = `Expense no.${i} : `;
            result.appendChild(input);
            result.appendChild(br);
        }
        const button_div = document.getElementById('button_div');
        const calculationButton = document.createElement('button');
        calculationButton.innerHTML = 'Calculate Budget';
        const resetButton = document.createElement('button');
        resetButton.innerText = 'Reset';
        if (NumberOfExpenses.value != '') {
            button_div.appendChild(calculationButton);
            button_div.appendChild(resetButton);
        }
        NumberOfExpenses.value = '';
        startBudgetbtn.disabled = true;
        const allinput = result.querySelectorAll('input');
        calculationButton.addEventListener(`click`, () => {
            calculation(userBudget, allinput);
            getIncomeHealth(userBudget.savings);
            getDisplayIncomeHealth(userBudget);
        });
        resetButton.addEventListener(`click`, () => {
            allinput.forEach((e) => {
                e.value = '';
            });
            div.innerHTML = '';
            result.innerHTML = '';
            button_div.innerHTML = '';
            startBudgetbtn.disabled = false;
        });
    });
};
runBudgetTracker();
export {};
//# sourceMappingURL=index.js.map