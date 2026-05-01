import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const fileName = 'expenses';
const args = process.argv.slice(2);

const Months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

const getExpenses = async () => {
    try {
        const file = await readFile(`${fileName}.json`, 'utf-8');
        return JSON.parse(file);
    } catch (error) {
        return [];
    }
};

const listExpenses = async () => {
    const expenses = await getExpenses();

    if (expenses.length === 0) {
        console.log('No expenses found');
        return;
    }

    const headers = ['ID', 'DATE', 'DESCRIPTION', 'AMOUNT'];

    const colsWidth = {
        id:
            Math.max(headers[0].length, ...expenses.map((e) => e.id.length)) +
            1,
        date: 10,
        description:
            Math.max(
                headers[2].length,
                ...expenses.map((e) => e.description.length),
            ) + 1,
        amount:
            Math.max(
                headers[3].length,
                ...expenses.map((e) => e.amount.length),
            ) + 1,
    };

    console.log(colsWidth);

    console.log(
        headers[0].padEnd(colsWidth.id),
        headers[1].padEnd(colsWidth.date),
        headers[2].padEnd(colsWidth.description),
        headers[3].padEnd(colsWidth.amount),
    );

    expenses.forEach((e) => {
        const date = new Date(e.date);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        const formattedYear = `${year}-${month}-${day}`;

        console.log(
            e.id.padEnd(colsWidth.id),
            formattedYear.padEnd(colsWidth.date),
            e.description.padEnd(colsWidth.description),
            e.amount.padEnd(colsWidth.amount),
        );
    });
};

const addExpense = async () => {
    let fileData;

    try {
        const file = await readFile(`${fileName}.json`, 'utf-8');
        fileData = JSON.parse(file);
    } catch (error) {
        fileData = [];
    }

    const descriptionFlagIndex = args.findIndex((a) => a === '--description');
    const amountFlagIndex = args.findIndex((a) => a === '--amount');

    if (descriptionFlagIndex === -1 || amountFlagIndex === -1) {
        console.error(
            'Error adding a expense. You need to have a --description <description> and an --amount <amount> flag.',
        );
        return;
    }

    const description = args[descriptionFlagIndex + 1];
    const amount = args[amountFlagIndex + 1];

    if (isNaN(Number(amount))) {
        console.error('Error adding a expense. The amount has to be a number');
        return;
    }

    const newExpense = {
        id: randomUUID(),
        date: new Date(),
        description,
        amount,
    };

    fileData.push(newExpense);

    try {
        await writeFile(`${fileName}.json`, JSON.stringify(fileData, null, 4));
        console.log(`Expense added successfully (ID: ${newExpense.id})`);
    } catch (error) {
        console.error('Error writing the file', error);
    }
};

const updateExpense = async () => {
    let fileData;

    try {
        const file = await readFile(`${fileName}.json`, 'utf-8');
        fileData = JSON.parse(file);
    } catch (error) {
        fileData = [];
    }

    if (fileData.length === 0) {
        console.log('No expenses found');
        return;
    }

    const idFlagIndex = args.findIndex((a) => a === '--id');

    if (idFlagIndex === -1) {
        console.error(
            'Error finding the expense to update. You need to provide an --id flag.',
        );
        return;
    }

    const id = args[idFlagIndex + 1];

    const expenseToUpdateIndex = fileData.findIndex((e) => e.id === id);
    const descriptionFlagIndex = args.findIndex((a) => a === '--description');
    const amountFlagIndex = args.findIndex((a) => a === '--amount');
    let description = null;
    let amount = null;

    if (descriptionFlagIndex === -1 && amountFlagIndex === -1) {
        console.error(
            'Error updating a expense. You need to provide a --description <description> or an --amount <amount> flag.',
        );
        return;
    }

    description =
        descriptionFlagIndex !== -1 ? args[descriptionFlagIndex + 1] : null;
    amount = amountFlagIndex !== -1 ? args[amountFlagIndex + 1] : null;

    if (expenseToUpdateIndex === -1) {
        console.log(`No expenses found with the ID: ${id}`);
        return;
    }

    if (amount && isNaN(Number(amount))) {
        console.error('Error adding a expense. The amount has to be a number');
        return;
    }

    fileData[expenseToUpdateIndex] = {
        ...fileData[expenseToUpdateIndex],
        description: description
            ? description
            : fileData[expenseToUpdateIndex].description,
        amount: amount ? amount : fileData[expenseToUpdateIndex].amount,
    };

    try {
        await writeFile(`${fileName}.json`, JSON.stringify(fileData, null, 4));
        console.log(`Expense updated successfully (ID: ${id})`);
    } catch (error) {
        console.error('Error writing the file', error);
    }
};

const expensesSummary = async () => {
    let expenses = [...(await getExpenses())];
    let fiterForMonth = false;
    let monthString = '';

    if (expenses.length === 0) {
        console.log('No expenses found');
        return;
    }

    const monthFlagIndex = args.findIndex((a) => a === '--month');

    if (monthFlagIndex !== -1) {
        const month = Number(args[monthFlagIndex + 1]);
        monthString = Months[month - 1];

        if (isNaN(month)) {
            console.error('The month has to be a number');
            return;
        }

        if (Number(month) < 1 || Number(month) > 12) {
            console.error(
                'For the month you have to pick a number between 1 and 12',
            );
            return;
        }

        expenses = [
            ...expenses.filter((e) => {
                const date = new Date(e.date);

                const eMonth = date.getMonth() + 1;

                return eMonth === month;
            }),
        ];

        if (expenses.length === 0) {
            console.log(`No expenses found for ${monthString}`);
            return;
        }

        fiterForMonth = true;
    }

    const amount = expenses.reduce(
        (acc, currentValue) => acc + Number(currentValue.amount),
        0,
    );

    fiterForMonth
        ? console.log(`Total expenses for ${monthString}: $${amount}`)
        : console.log(`Total expenses: $${amount}`);
};

const deleteExpense = async () => {
    let fileData;

    try {
        const file = await readFile(`${fileName}.json`, 'utf-8');
        fileData = JSON.parse(file);
    } catch (error) {
        fileData = [];
    }

    if (fileData.length === 0) {
        console.log('No expenses found');
        return;
    }

    const idFlagIndex = args.findIndex((a) => a === '--id');

    if (idFlagIndex === -1) {
        console.error(
            'Error finding the expense to delete. You need to provide an --id flag.',
        );
        return;
    }

    const id = args[idFlagIndex + 1];

    const expenseToDeleteIndex = fileData.findIndex((e) => e.id === id);

    if (expenseToDeleteIndex === -1) {
        console.log(`No expenses found with the ID: ${id}`);
        return;
    }

    fileData.splice(expenseToDeleteIndex, 1);

    try {
        await writeFile(`${fileName}.json`, JSON.stringify(fileData, null, 4));
        console.log(`Expense deleted successfully (ID: ${id})`);
    } catch (error) {
        console.error('Error writing the file', error);
    }
};

switch (args[0]) {
    case 'list':
        listExpenses();
        break;
    case 'add':
        addExpense();
        break;
    case 'update':
        updateExpense();
        break;
    case 'summary':
        expensesSummary();
        break;
    case 'delete':
        deleteExpense();
        break;
}
