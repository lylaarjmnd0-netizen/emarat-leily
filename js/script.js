const form = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const guests = document.getElementById('guests').value || 'مشخص نشده';
  const eventType = document.getElementById('eventType').value || 'مشخص نشده';
  const notes = document.getElementById('notes').value.trim();

  const message =
    `سلام، درخواست رزرو تالار عمارت لیلی:\n` +
    `نام: ${name}\n` +
    `شماره تماس: ${phone}\n` +
    `تاریخ مراسم: ${date}\n` +
    `تعداد مهمان: ${guests}\n` +
    `نوع مراسم: ${eventType}` +
    (notes ? `\nتوضیحات: ${notes}` : '');

  if (navigator.clipboard) {
    navigator.clipboard.writeText(message).catch(() => {});
  }

  toast.style.display = 'block';
  const telegramUrl = `https://t.me/+989132782234?text=${encodeURIComponent(message)}`;
  window.open(telegramUrl, '_blank');

  setTimeout(() => { toast.style.display = 'none'; }, 3500);
});
