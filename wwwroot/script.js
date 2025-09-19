document.addEventListener('DOMContentLoaded', function () {
    fetch('https://localhost:7145/api/InvoiceApi')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('invoice-container');
            if (Array.isArray(data)) {
                if (data.length === 0) {
                    container.innerHTML = "<p>No invoices found.</p>";
                    return;
                }
                container.innerHTML = data.map(invoice => `
                            <div class="invoice-card">
                                <div class="invoice-title">Invoice #${invoice.id ?? invoice.invoiceId ?? 'N/A'}</div>
                                <div class="invoice-field">
                                    <span class="invoice-label">Date:</span>
                                    <span class="invoice-value">${invoice.date ?? invoice.invoiceDate ?? 'N/A'}</span>
                                </div>
                                <div class="invoice-field">
                                    <span class="invoice-label">Customer:</span>
                                    <span class="invoice-value">${invoice.customerName ?? 'N/A'}</span>
                                </div>
                                <div class="invoice-field">
                                    <span class="invoice-label">Amount:</span>
                                    <span class="invoice-value">${invoice.amount ?? invoice.total ?? 'N/A'}</span>
                                </div>
                                <!-- Add more fields as needed -->
                            </div>
                        `).join('');
            } else {
                container.innerHTML = "<p>Unexpected data format.</p>";
            }
        })
        .catch(error => {
            document.getElementById('invoice-container').innerText = 'Failed to load invoice data.';
            console.error('Fetch error:', error);
        });
});
