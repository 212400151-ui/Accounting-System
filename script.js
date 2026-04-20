let entries = [];

const accounts = [
   // Assets
   {code: "1", name:"Assets", type:"assets"},
   {code: "101", name:"Fixed Assets", type:"assets"},
   {code: "102", name:"Banks and Cash", type:"assets"},
   {code: "103", name:"Customers", type:"assets"},
   {code: "104", name:"Sundery Debtors", type:"assets"},
   {code: "105", name:"Inventory", type:"assets"},
   
   // Liabilities
   {code: "2", name:"Liabilities", type: "liabilities"},
   {code: "201", name:"Non-Current Liabilities", type: "liabilities"},
   {code: "202", name:" Current Liabilities", type: "liabilities"},

   // Owner Equity
   {code: "3", name:"equity", type: "equity"},
   {code: "301", name:"Capital Accounts", type: "equity"},

   // Expenses
   {code: "4", name:"expense", type: "expense"},
   {code: "401", name:"operating expense", type: "expense"},
   {code: "402", name:"G&A expense", type: "expense "},

   // Revenues
   {code: "5", name:"revenues", type: "revenue"},
   {code: "501", name:"Direct revenues", type: "revenue"},
   {code: "502", name:"indirect revenues", type: "revenue"},
];

document.getElementById("accountCode").addEventListener("input", function () {
    let code = this.value;

    let account = accounts.find(acc => acc.code === code);

    if (account) {
        document.getElementById("accountName").value = account.name;

        // 🔥 ADD THIS LINE
        handleAccountType(account.type);

    } else {
        document.getElementById("accountName").value = "";
    }
});

// Add Journal Entry
function addEntry() {
    let code = document.getElementById("accountCode").value;
    let name = document.getElementById("accountName").value;
    let debit = parseFloat(document.getElementById("debit").value) || 0;
    let credit = parseFloat(document.getElementById("credit").value) || 0;
    let description = document.getElementById("description").value;
    let date = Number(document.getElementById("EntryDate").value);

    if (!code || !name) {
        return alert("Enter valid account code");
    }

    // Get type automatically
    let account = accounts.find(acc => acc.code === code);
    let type = account.type;

    entries.push({ code, name, type, debit, credit, description });

    displayJournal();
}

// Display Journal
function displayJournal() {
    let table = document.getElementById("journalTable");

    table.innerHTML = `
    <tr>
        <th>Code</th>
        <th>Account</th>
        <th>Type</th>
        <th>Debit</th>
        <th>Date</th>
        <th>Credit</th>
        <th>Description</th>
        <th>Action</th>   <!-- NEW -->
    </tr>
`;

entries.forEach((e, index) => {
    table.innerHTML += `
        <tr>
            <td>${e.code}</td>
            <td>${e.name}</td>
            <td>${e.type}</td>
            <td>${e.debit}</td>
            <td>${e.date || ""}</td>
            <td>${e.credit}</td>
            <td>${e.description}</td>
            <td>
                <button onclick="deleteEntry(${index})">X</button>
            </td>
        </tr>
    `;
});
}

function handleAccountType(type) {
    const debitInput = document.getElementById("debit");
    const creditInput = document.getElementById("credit");

    // Reset first
    debitInput.disabled = false;
    creditInput.disabled = false;

    if (type === "expense") {
        creditInput.value = "";
        creditInput.disabled = true;
    }

    if (type === "revenue") {
        debitInput.value = "";
        debitInput.disabled = true;
    }
}

function deleteEntry(index) {
    entries.splice(index, 1);  // remove item
    displayJournal();          // refresh table
}

// Trial Balance
function generateTrialBalance() {
    let totals = {};

    entries.forEach(e => {
        if (!totals[e.code]) {
            totals[e.code] = {
                name: e.name,
                debit: 0,
                credit: 0
            };
        }

        totals[e.code].debit += e.debit;
        totals[e.code].credit += e.credit;
    });

    let table = document.getElementById("trialTable");
    table.innerHTML = `
        <tr>
            <th>Code</th>
            <th>Account</th>
            <th>Debit</th>
            <th>Credit</th>
        </tr>
    `;

    for (let code in totals) {
        table.innerHTML += `
            <tr>
                <td>${code}</td>
                <td>${totals[code].name}</td>
                <td>${totals[code].debit}</td>
                <td>${totals[code].credit}</td>
            </tr>
        `;
    }
}

// Income Statement
function generateIncomeStatement() {
    let revenue = 0;
    let expenses = 0;

    entries.forEach(e => {
        if (e.type === "revenue") revenue += e.credit;
        if (e.type === "expense") expenses += e.debit;
    });

    let net = revenue - expenses;

    document.getElementById("income").innerHTML = `
        Revenue: ${revenue} <br>
        Expenses: ${expenses} <br>
        <strong>Net Income: ${net}</strong>
    `;
}

function generateBalanceSheet() {
    let assets = 0, liabilities = 0, equity = 0;
    let revenue = 0, expenses = 0;

    entries.forEach(e => {
        if (e.type === "asset") assets += e.debit - e.credit;
        if (e.type === "liability") liabilities += e.credit - e.debit;
        if (e.type === "equity") equity += e.credit - e.debit;

        if (e.type === "revenue") revenue += e.credit;
        if (e.type === "expense") expenses += e.debit;
    });

    let netIncome = revenue - expenses;

    document.getElementById("balance").innerHTML = `
        <h3>Assets</h3>
        ${assets} <br><br>

        <h3>Liabilities</h3>
        ${liabilities} <br><br>

        <h3>Owner Equity</h3>
        ${equity + netIncome} <br>
        <small>(Includes Net Income: ${netIncome})</small>
    `;
}

function showSection(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
}

// Load on start
displayJournal();
