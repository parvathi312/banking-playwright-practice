let balance = 1000;
const form = document.querySelector('#transfer');
const message = document.querySelector('#message');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const beneficiary = document.querySelector('#beneficiary');
  const raw = document.querySelector('#amount').value;
  const amount = Number(raw);
  if (!beneficiary.value) { message.textContent = 'Please select a beneficiary.'; return; }
  if (!raw || !Number.isFinite(amount) || amount <= 0 || !Number.isInteger(amount * 100)) { message.textContent = 'Enter a valid amount greater than zero.'; return; }
  if (amount > balance) { message.textContent = 'Insufficient balance.'; return; }
  balance = Math.round((balance - amount) * 100) / 100;
  document.querySelector('[data-testid="balance"]').textContent = `$${balance.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  message.textContent = `Transfer successful: $${amount.toFixed(2)} to ${beneficiary.options[beneficiary.selectedIndex].text}.`;
  const item = document.createElement('li'); item.textContent = message.textContent;
  document.querySelector('#history').prepend(item);
  form.reset();
});
