document.addEventListener('DOMContentLoaded', function () {
    const all_transaction = JSON.parse(localStorage.getItem('all_txn')) || [];
    console.log(all_transaction);


    const total_balance = document.getElementById('total-balance');
    const total_income = document.getElementById('total-income');
    const total_expense = document.getElementById('total-expense');
    const type = document.getElementById('type');
    const date = document.getElementById('date');
    const amount = document.getElementById('amount');
    const category = document.getElementById('category');
    const btn = document.getElementById('btn');
    const form = document.getElementById('transaction-form');
    const transaction_history = document.querySelector('.transaction-history');

    function updateList(amount, category, date, type) {
        const itemEl = document.createElement('li');
        itemEl.classList.add('transaction-item');

        const iconEl = document.createElement('div');
        iconEl.innerText = type === 'income' ? '+' : '-';
        iconEl.classList.add('transaction-icon');

        const categoryEl = document.createElement('div');
        categoryEl.classList.add('transaction-category');
        categoryEl.innerText = category;

        const amountEl = document.createElement('div');
        amountEl.innerText = '$' + amount;
        amountEl.classList.add('transaction-amount');

        const dateEl = document.createElement('div');
        dateEl.innerText = date;
        dateEl.className = 'transaction-date';

        const deleteEl = document.createElement('button');
        deleteEl.innerText = "x";
        deleteEl.classList.add('delete');

        const transaction_list = transaction_history.querySelector('.transaction-list');

        deleteEl.addEventListener('click', (event) => {
            console.log(all_transaction);
            const itemEl = event.currentTarget.closest('.transaction-item')
            const index = Array.from(transaction_list.children).indexOf(itemEl);
            console.log(index);
            all_transaction.splice(index, 1);
            updateBalances();
            itemEl.remove();
        })

        itemEl.append(iconEl, categoryEl, dateEl, amountEl, deleteEl);
        transaction_list.prepend(itemEl);

        form.reset();
    }

    function updateBalances() {
        let income = 0;
        let expense = 0;
        let balance = 0;

        all_transaction.forEach((transaction) => {
            if (transaction.expense_type === "income") {
                income += parseFloat(transaction.expense_amount);
                balance += parseFloat(transaction.expense_amount);
            } else {
                expense += parseFloat(transaction.expense_amount);
                balance -= parseFloat(transaction.expense_amount);
            }
        })

        total_balance.innerText = '$' + balance;
        total_income.innerText = '$' + income;
        total_expense.innerText = '$' + expense;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        expense_type = type.value;
        expense_date = new Date(date.value).toLocaleDateString('en-US', {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
        expense_amount = parseFloat(amount.value);
        expense_category = category.value;

        updateList(expense_amount, expense_category, expense_date, expense_type);
        all_transaction.unshift({ expense_amount, expense_category, expense_date, expense_type })
        localStorage.setItem('all_txn', JSON.stringify(all_transaction));
        updateBalances();
    })

    updateBalances();
    all_transaction.forEach((transaction) => updateList(transaction.expense_amount, transaction.expense_category, transaction.expense_date, transaction.expense_type))
})
