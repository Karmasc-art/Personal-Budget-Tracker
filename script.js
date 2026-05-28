const API_URL = 'http://localhost:5000/api/transactions';
const CAT_URL = 'http://localhost:5000/api/categories';

const transactionForm = document.getElementById('transaction-form');
const transactionList = document.getElementById('transaction-list');
const categorySelect = document.getElementById('category-select');
const typeSelect = document.getElementById('type');

// Global array to store categories retrieved from the database
let dynamicCategories = [];

// Load system options and items when the page opens
window.addEventListener('DOMContentLoaded', async () => {
  await fetchCategories();
  await fetchTransactions();
  
  // Listen for changes on the Income/Expense dropdown to filter categories instantly
  typeSelect.addEventListener('change', filterCategoriesByType);
});

// Fetch categories dynamically from the database
async function fetchCategories() {
  try {
    const response = await fetch(CAT_URL);
    dynamicCategories = await response.json();
    
    // Initial filter based on whatever default type is selected (usually 'expense')
    filterCategoriesByType();
  } catch (error) {
    console.error('Error getting database categories:', error);
  }
}

//Filters the category dropdown list based on the selected transaction type
function filterCategoriesByType() {
  const selectedType = typeSelect.value; // 'income' or 'expense'
  
  // Reset dropdown
  categorySelect.innerHTML = '<option value="">-- Select Category --</option>';
  
  // Only display categories that match the selected transaction type
  const filtered = dynamicCategories.filter(category => category.type === selectedType);
  
  filtered.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  });
}

// Fetch and display all transactions
async function fetchTransactions() {
  try {
    const response = await fetch(API_URL);
    const transactions = await response.json();

    transactionList.innerHTML = '';

    transactions.forEach(transaction => {
      const li = document.createElement('li');
      const displayedCategory = transaction.category_name || 'Uncategorized';

      li.innerHTML = `
        <div>
          <strong>${transaction.title}</strong> 
          <span class="tag">${displayedCategory}</span>
          <br>
          <small class="${transaction.type}">Nu. ${transaction.amount} (${transaction.type})</small>
        </div>
        <div>
          <button class="edit-btn" onclick="editTransaction(
            ${transaction.id},
            '${transaction.title}',
            ${transaction.amount},
            '${transaction.type}',
            ${transaction.category_id || ''}
          )">Edit</button>
          <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">Delete</button>
        </div>
      `;
      transactionList.appendChild(li);
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
  }
}

// Add new transaction using dynamic relational id
transactionForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const amount = document.getElementById('amount').value;
  const type = typeSelect.value;
  const category_id = categorySelect.value;

  if (!category_id) {
    alert('Please select a valid category matching the transaction type.');
    return;
  }

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount, type, category_id: parseInt(category_id) })
    });

    transactionForm.reset();
    // Re-run filter so the dropdown options reset correctly for the default type
    filterCategoriesByType();
    fetchTransactions();
  } catch (error) {
    console.error('Error inserting transaction:', error);
  }
});

// Delete transaction
async function deleteTransaction(id) {
  if (!confirm('Delete this transaction record permanently?')) return;
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTransactions();
  } catch (error) {
    console.error('Error deleting item:', error);
  }
}

// show transaction cleanly using dynamic selections
async function editTransaction(id, oldTitle, oldAmount, oldType, oldCatId) {
  const title = prompt('Update title:', oldTitle);
  const amount = prompt('Update amount (Nu.):', oldAmount);
  const type = prompt('Update type (income/expense):', oldType).toLowerCase();
  
  // Validation guard during prompt updates
  if (type !== 'income' && type !== 'expense') {
    alert('Invalid type! Please enter either "income" or "expense".');
    return;
  }

  // Display only the relevant categories in the alert prompt instruction helper
  const allowedCategories = dynamicCategories.filter(c => c.type === type);
  const catListString = allowedCategories.map(c => `${c.id}: ${c.name}`).join('\n');
  
  const category_id = prompt(`Select a matching Category ID:\n${catListString}`, oldCatId);

  if (!title || !amount || !type || !category_id) return;

  // Final check before sending to server
  const selectedCategory = dynamicCategories.find(c => c.id === parseInt(category_id));
  if (!selectedCategory || selectedCategory.type !== type) {
    alert('Error: The chosen category type does not match the transaction type!');
    return;
  }

  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        amount,
        type,
        category_id: parseInt(category_id)
      })
    });
    fetchTransactions();
  } catch (error) {
    console.error('Error processing update:', error);
  }
}