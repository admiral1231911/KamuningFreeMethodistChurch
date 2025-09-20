// Check if user is logged in
if (!localStorage.getItem('adminLoggedIn')) {
    window.location.href = 'reports.html';
}

// Initialize data if not exists
if (!localStorage.getItem('donations')) {
    const initialDonations = [
        { id: 1, name: 'Anonymous', amount: 1000000, date: '2025-01-15' },
        { id: 2, name: 'Santos Family', amount: 500000, date: '2025-02-20' },
        { id: 3, name: 'Anonymous', amount: 2000000, date: '2025-03-10' },
        { id: 4, name: 'Cruz Foundation', amount: 1500000, date: '2025-04-05' },
        { id: 5, name: 'Anonymous', amount: 800000, date: '2025-05-12' },
        { id: 6, name: 'Reyes Corporation', amount: 1200000, date: '2025-06-18' }
    ];
    localStorage.setItem('donations', JSON.stringify(initialDonations));
}

if (!localStorage.getItem('buildingFundGoal')) {
    localStorage.setItem('buildingFundGoal', '25700000');
}

// Set today's date as default
document.getElementById('donationDate').value = new Date().toISOString().split('T')[0];
document.getElementById('newGoal').value = localStorage.getItem('buildingFundGoal');

function addDonation(event) {
    event.preventDefault();
    
    const donations = JSON.parse(localStorage.getItem('donations'));
    const newId = Math.max(...donations.map(d => d.id)) + 1;
    
    const newDonation = {
        id: newId,
        name: document.getElementById('donorName').value,
        amount: parseInt(document.getElementById('amount').value),
        date: document.getElementById('donationDate').value
    };
    
    donations.push(newDonation);
    localStorage.setItem('donations', JSON.stringify(donations));
    
    // Update progress bars if function exists
    if (typeof updateProgressBars === 'function') {
        updateProgressBars();
    }
    
    // Clear form
    document.getElementById('donorName').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('donationDate').value = new Date().toISOString().split('T')[0];
    
    alert('Donation added successfully!');
    loadDonations();
}

function updateGoal(event) {
    event.preventDefault();
    
    const newGoal = document.getElementById('newGoal').value;
    localStorage.setItem('buildingFundGoal', newGoal);
    
    alert('Building fund goal updated successfully!');
}

function deleteDonation(id) {
    if (confirm('Are you sure you want to delete this donation?')) {
        const donations = JSON.parse(localStorage.getItem('donations'));
        const updatedDonations = donations.filter(d => d.id !== id);
        localStorage.setItem('donations', JSON.stringify(updatedDonations));
        
        // Update progress bars if function exists
        if (typeof updateProgressBars === 'function') {
            updateProgressBars();
        }
        
        loadDonations();
        alert('Donation deleted successfully!');
    }
}

function editDonation(id) {
    const donations = JSON.parse(localStorage.getItem('donations'));
    const donation = donations.find(d => d.id === id);
    
    const newName = prompt('Enter donor name:', donation.name);
    if (newName === null) return;
    
    const newAmount = prompt('Enter amount:', donation.amount);
    if (newAmount === null) return;
    
    const newDate = prompt('Enter date (YYYY-MM-DD):', donation.date);
    if (newDate === null) return;
    
    donation.name = newName;
    donation.amount = parseInt(newAmount);
    donation.date = newDate;
    
    localStorage.setItem('donations', JSON.stringify(donations));
    
    // Update progress bars if function exists
    if (typeof updateProgressBars === 'function') {
        updateProgressBars();
    }
    
    loadDonations();
    alert('Donation updated successfully!');
}

function loadDonations() {
    const donations = JSON.parse(localStorage.getItem('donations'));
    const tableHtml = `
        <table class="donors-table">
            <thead>
                <tr>
                    <th>Donor</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${donations.map(donation => `
                    <tr>
                        <td>${donation.name}</td>
                        <td>₱${donation.amount.toLocaleString()}</td>
                        <td>${new Date(donation.date).toLocaleDateString()}</td>
                        <td>
                            <button onclick="editDonation(${donation.id})" style="background: #FFD700; border: none; padding: 5px 10px; border-radius: 3px; margin-right: 5px; cursor: pointer;">Edit</button>
                            <button onclick="deleteDonation(${donation.id})" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    document.getElementById('donationsTable').innerHTML = tableHtml;
}

function logout() {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'reports.html';
}

// Load donations on page load
loadDonations();