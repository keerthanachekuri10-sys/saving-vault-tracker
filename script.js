document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const connectWalletBtn = document.getElementById('connectWalletBtn');
    const totalBalanceEl = document.getElementById('totalBalance');
    const depositForm = document.getElementById('depositForm');
    const depositAmountInput = document.getElementById('depositAmount');
    const transactionList = document.getElementById('transactionList');
    const progressBar = document.getElementById('progressBar');
    const milestoneText = document.getElementById('milestoneText');
    
    // Milestones
    const MILESTONE_MAX = 1000;
    const badges = {
        100: document.getElementById('badgeBronze'),
        500: document.getElementById('badgeSilver'),
        1000: document.getElementById('badgeGold')
    };

    // State
    let isWalletConnected = false;
    let totalSavings = 0.00;
    let transactions = [];

    // Format number to 2 decimal places
    const formatALGO = (num) => parseFloat(num).toFixed(2);

    // Format Date
    const formatDate = (date) => {
        return new Intl.DateTimeFormat('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        }).format(date);
    };

    // Update UI based on State
    const updateUI = () => {
        // Update Balance
        totalBalanceEl.innerText = formatALGO(totalSavings);

        // Update Progress Bar
        const percentage = Math.min((totalSavings / MILESTONE_MAX) * 100, 100);
        progressBar.style.width = `${percentage}%`;
        milestoneText.innerText = `${formatALGO(totalSavings)} / ${MILESTONE_MAX} ALGO`;

        // Update Badges
        Object.keys(badges).forEach(milestone => {
            if (totalSavings >= parseInt(milestone)) {
                badges[milestone].classList.add('achieved');
            } else {
                badges[milestone].classList.remove('achieved');
            }
        });

        // Update Transactions
        if (transactions.length === 0) {
            transactionList.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-receipt"></i>
                    <p>No transactions yet</p>
                </div>
            `;
        } else {
            transactionList.innerHTML = transactions.map(tx => `
                <div class="transaction-item">
                    <div class="tx-info">
                        <span class="tx-type"><i class="fa-solid fa-arrow-turn-down" style="color:var(--accent); margin-right: 5px;"></i> ${tx.type}</span>
                        <span class="tx-date">${formatDate(tx.date)}</span>
                    </div>
                    <span class="tx-amount">+${formatALGO(tx.amount)} ALGO</span>
                </div>
            `).join('');
        }
    };

    // Connect Wallet Handler
    connectWalletBtn.addEventListener('click', () => {
        if (!isWalletConnected) {
            connectWalletBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Connecting...';
            setTimeout(() => {
                isWalletConnected = true;
                connectWalletBtn.innerHTML = '<i class="fa-solid fa-check"></i> Connected: 0xXF9...A32';
                connectWalletBtn.classList.add('connected');
                connectWalletBtn.style.background = 'rgba(45, 212, 191, 0.2)';
                connectWalletBtn.style.color = 'var(--accent)';
                connectWalletBtn.style.boxShadow = 'none';
                connectWalletBtn.style.border = '1px solid var(--accent)';
            }, 1000);
        }
    });

    // Deposit Handler
    depositForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!isWalletConnected) {
            alert('Please connect your wallet first!');
            return;
        }

        const amount = parseFloat(depositAmountInput.value);
        if (isNaN(amount) || amount <= 0) return;

        // Simulate transaction processing
        const btn = depositForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
        btn.disabled = true;

        setTimeout(() => {
            // Update State
            totalSavings += amount;
            transactions.unshift({
                id: Date.now(),
                type: 'Deposit',
                amount: amount,
                date: new Date()
            });

            // Re-render and reset
            updateUI();
            depositAmountInput.value = '';
            
            // Reset button
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 800);
    });

    // Initial render
    updateUI();
});
