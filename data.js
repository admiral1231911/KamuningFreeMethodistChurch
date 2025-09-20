// Data management functions for the website

function getDonations() {
    const donations = localStorage.getItem('donations');
    if (!donations) {
        const initialDonations = [
            { id: 1, name: 'Anonymous', amount: 1000000, date: '2025-01-15' },
            { id: 2, name: 'Santos Family', amount: 500000, date: '2025-02-20' },
            { id: 3, name: 'Anonymous', amount: 2000000, date: '2025-03-10' },
            { id: 4, name: 'Cruz Foundation', amount: 1500000, date: '2025-04-05' },
            { id: 5, name: 'Anonymous', amount: 800000, date: '2025-05-12' },
            { id: 6, name: 'Reyes Corporation', amount: 1200000, date: '2025-06-18' }
        ];
        localStorage.setItem('donations', JSON.stringify(initialDonations));
        return initialDonations;
    }
    return JSON.parse(donations);
}

function getBuildingFundGoal() {
    const goal = localStorage.getItem('buildingFundGoal');
    return goal ? parseInt(goal) : 25700000;
}

function getTotalRaised() {
    const donations = getDonations();
    return donations.reduce((total, donation) => total + donation.amount, 0);
}

function updateProgressBars() {
    const goal = getBuildingFundGoal();
    const raised = getTotalRaised();
    const percentage = (raised / goal) * 100;
    const remaining = goal - raised;

    // Update all progress elements on the page
    const raisedElements = document.querySelectorAll('.raised');
    const goalElements = document.querySelectorAll('.goal');
    const remainingElements = document.querySelectorAll('.remaining');
    const progressFills = document.querySelectorAll('.progress-fill');

    raisedElements.forEach(el => el.textContent = `₱${raised.toLocaleString()}`);
    goalElements.forEach(el => el.textContent = `of ₱${goal.toLocaleString()}`);
    remainingElements.forEach(el => el.textContent = `₱${remaining.toLocaleString()} remaining`);
    progressFills.forEach(el => el.style.width = `${percentage}%`);
}

// Reset and initialize data
function resetData() {
    localStorage.removeItem('donations');
    localStorage.removeItem('buildingFundGoal');
    const initialDonations = [
        { id: 1, name: 'Anonymous', amount: 1000000, date: '2025-01-15' },
        { id: 2, name: 'Santos Family', amount: 500000, date: '2025-02-20' },
        { id: 3, name: 'Anonymous', amount: 2000000, date: '2025-03-10' },
        { id: 4, name: 'Cruz Foundation', amount: 1500000, date: '2025-04-05' },
        { id: 5, name: 'Anonymous', amount: 800000, date: '2025-05-12' },
        { id: 6, name: 'Reyes Corporation', amount: 1200000, date: '2025-06-18' }
    ];
    localStorage.setItem('donations', JSON.stringify(initialDonations));
    localStorage.setItem('buildingFundGoal', '25700000');
    updateProgressBars();
}

// Update progress bars when page loads
document.addEventListener('DOMContentLoaded', () => {
    resetData();
    updateProgressBars();
});