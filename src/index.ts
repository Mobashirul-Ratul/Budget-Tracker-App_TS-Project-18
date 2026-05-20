//calculation func///
function getTax(income:number, taxPer:number):number {
  return income * taxPer;
}
function getNetIncome(income:number, tax:number):number {
  return income - tax;
}
function getRemainingBalance(netIncome:number, expense:number):number {
  return netIncome - expense;
}
function getSavings(remainingBal:number, per:number):number {
  return remainingBal * per;
}

function getIncomeHealth(savings: number):string {
  let finalStaus:string = '';

  if (savings >= 1000) {
    finalStaus = 'Excellent';
  } else if (savings >= 500 && savings <= 999) {
    finalStaus = 'Good';
  } else if (savings >= 100 && savings <= 499) {
    finalStaus = 'Needs Improvement';
  } else {
    finalStaus = 'Critical';
  }

  return finalStaus;
}

function checkWarning(totalExpense:number, netIncome:number):string {
  let warningMessage:string = '';
  if (totalExpense > netIncome) {
    warningMessage = 'Warning: You are spending more than your income!';
  }
  return warningMessage;
}

const div = document.getElementById('display') as HTMLDivElement;
function getDisplayIncomeHealth(userBudget:any):void {
  const health:string = getIncomeHealth(userBudget.savings);

  const warning:string = checkWarning(userBudget.totalExpense, userBudget.netIncome);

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

const calculation = ( userBudget: any,allinput: NodeListOf<HTMLInputElement>): void => {
  let mainExpense:number = 0;

  allinput.forEach((e: HTMLInputElement) => {
    mainExpense += +e.value;
  });

  userBudget.totalExpense = mainExpense;

  userBudget.tax = getTax(userBudget.income, 0.1);
  userBudget.netIncome = getNetIncome(userBudget.income, userBudget.tax);
  userBudget.remainingBalance = getRemainingBalance(
    userBudget.netIncome,
    userBudget.totalExpense,
  );
  userBudget.savings = getSavings(userBudget.remainingBalance, 0.2);
};

const runBudgetTracker = ():void => {
  const user_name = document.getElementById('user_name') as HTMLInputElement;

  const income = document.getElementById('income') as HTMLInputElement;
  const NumberOfExpenses = document.getElementById('NumberOfExpenses') as HTMLInputElement;

  const result = document.getElementById('result') as HTMLDivElement;

  const startBudgetbtn = document.getElementById('startBudgetbtn') as HTMLButtonElement;

  startBudgetbtn.addEventListener(`click`, () => {
    const userBudget:any = {
      users_name: user_name.value,
      income: income.value,
      totalExpense: 0,

      tax: 0,
      netIncome: 0,
      remainingBalance: 0,
      savings: 0,
      incomeHealth: 0,
    };

    let len:string = NumberOfExpenses.value;

    for (let i = 1; i <= +len; i++) {
      const label = document.createElement('label') as HTMLLabelElement;
      const input = document.createElement('input') as HTMLInputElement;

      const br = document.createElement('br');

      const lab = result.appendChild(label);
      lab.innerHTML = `Expense no.${i} : `;

      result.appendChild(input);

      result.appendChild(br);
    }

    const button_div = document.getElementById('button_div') as HTMLDivElement;
    const calculationButton = document.createElement('button') as HTMLButtonElement;
    calculationButton.innerHTML = 'Calculate Budget';
    const resetButton = document.createElement('button');
    resetButton.innerText = 'Reset';

    if (NumberOfExpenses.value != '') {
      button_div.appendChild(calculationButton);
      button_div.appendChild(resetButton);
    }

    NumberOfExpenses.value = '';
    startBudgetbtn.disabled = true;

    const allinput = result.querySelectorAll('input') as NodeListOf<HTMLInputElement>;

    calculationButton.addEventListener(`click`, () => {
      calculation(userBudget, allinput);
      getIncomeHealth(userBudget.savings);
      getDisplayIncomeHealth(userBudget);
    });

    resetButton.addEventListener(`click`, () => {
      allinput.forEach((e:HTMLInputElement) => {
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
