let incomeList = [];
let expenseList = [];

function updateOverallBalanceLine() {
    const totalIncome = incomeList.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenseList.reduce((sum, item) => sum + item.amount, 0);
    const savings = parseFloat(document.getElementById('savings').value) || 0;
    const balance = totalIncome - totalExpense - savings;

    document.getElementById('totalIncomeLine').textContent =
        `Сумма доходов: ${totalIncome.toFixed(2)} руб.`;
    document.getElementById('totalExpenseLine').textContent =
        `Сумма расходов: ${totalExpense.toFixed(2)} руб.`;
    document.getElementById('overallBalanceLine').textContent =
        `Общий баланс (остаток): ${balance.toFixed(2)} руб.`;
}

function updateIncomeExpenseLists() {
    const incomeTbody = document.getElementById('incomeTableBody');
    const expenseTbody = document.getElementById('expenseTableBody');

    incomeTbody.innerHTML = '';
    expenseTbody.innerHTML = '';

    incomeList.forEach((item, index) => {
        const row = document.createElement('tr');

        const numCell = document.createElement('td');
        numCell.className = 'col-num';
        numCell.textContent = String(index + 1);

        const amountCell = document.createElement('td');
        amountCell.textContent = `${item.amount} руб.`;

        const descCell = document.createElement('td');
        descCell.textContent = item.description;

        const actionsCell = document.createElement('td');
        actionsCell.className = 'col-actions';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-icon btn-danger';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.setAttribute('aria-label', `Удалить доход №${index + 1}`);
        deleteBtn.addEventListener('click', function () {
            incomeList.splice(index, 1);
            updateIncomeExpenseLists();
        });

        actionsCell.appendChild(deleteBtn);

        row.appendChild(numCell);
        row.appendChild(amountCell);
        row.appendChild(descCell);
        row.appendChild(actionsCell);
        incomeTbody.appendChild(row);
    });

    expenseList.forEach((item, index) => {
        const row = document.createElement('tr');

        const numCell = document.createElement('td');
        numCell.className = 'col-num';
        numCell.textContent = String(index + 1);

        const amountCell = document.createElement('td');
        amountCell.textContent = `${item.amount} руб.`;

        const descCell = document.createElement('td');
        descCell.textContent = item.description;

        const actionsCell = document.createElement('td');
        actionsCell.className = 'col-actions';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-icon btn-danger';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.setAttribute('aria-label', `Удалить расход №${index + 1}`);
        deleteBtn.addEventListener('click', function () {
            expenseList.splice(index, 1);
            updateIncomeExpenseLists();
        });

        actionsCell.appendChild(deleteBtn);

        row.appendChild(numCell);
        row.appendChild(amountCell);
        row.appendChild(descCell);
        row.appendChild(actionsCell);
        expenseTbody.appendChild(row);
    });

    updateOverallBalanceLine();
}

document.getElementById('addIncomeButton').addEventListener('click', function () {
    const incomeAmount = parseFloat(document.getElementById('incomeAmount').value);
    const incomeDescription = document.getElementById('incomeDescription').value;

    if (isNaN(incomeAmount) || incomeDescription.trim() === '') {
        alert('Пожалуйста, введите корректные данные для дохода.');
        return;
    }

    incomeList.push({ amount: incomeAmount, description: incomeDescription });
    document.getElementById('incomeAmount').value = '';
    document.getElementById('incomeDescription').value = '';
    updateIncomeExpenseLists();
});

document.getElementById('addExpenseButton').addEventListener('click', function () {
    const expenseAmount = parseFloat(document.getElementById('expenseAmount').value);
    const expenseDescription = document.getElementById('expenseDescription').value;

    if (isNaN(expenseAmount) || expenseDescription.trim() === '') {
        alert('Пожалуйста, введите корректные данные для расхода.');
        return;
    }

    expenseList.push({ amount: expenseAmount, description: expenseDescription });
    document.getElementById('expenseAmount').value = '';
    document.getElementById('expenseDescription').value = '';
    updateIncomeExpenseLists();
});

document.getElementById('savings').addEventListener('input', function () {
    updateOverallBalanceLine();
});

document.getElementById('budgetForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const totalIncome = incomeList.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenseList.reduce((sum, item) => sum + item.amount, 0);
    const savings = parseFloat(document.getElementById('savings').value) || 0;

    if (isNaN(totalIncome) || isNaN(totalExpense)) {
        document.getElementById('result').textContent = 'Ошибка в расчетах. Проверьте данные.';
        return;
    }

    const balance = totalIncome - totalExpense - savings;

    let resultMessage = `Ваш баланс: ${balance.toFixed(2)} руб.`;

    if (balance < 0) {
        resultMessage += ' Вы находитесь в минусе!';
    } else if (balance === 0) {
        resultMessage += ' Ваш бюджет сбалансирован.';
    } else {
        resultMessage += ' Ваш бюджет в плюсе!';
    }

    document.getElementById('result').textContent = resultMessage;
    updateOverallBalanceLine();
});

updateOverallBalanceLine();
