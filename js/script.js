const form = document.querySelector('#booking form') || document.querySelector('form');
const toast = document.getElementById('toast');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim() || '';
    const phone = document.getElementById('phone')?.value.trim() || '';
    const date = document.getElementById('date')?.value;
    const guests = document.getElementById('guests')?.value || 'مشخص نشده';
    const eventType = document.getElementById('eventType')?.value || 'مشخص نشده';
    const notes = document.getElementById('notes')?.value.trim() || '';

    const message =
      'سلام، درخواست رزرو تالار عمارت لیلی\n' +
      `نام: ${name}\n` +
      `شماره تماس: ${phone}\n` +
      `تاریخ مراسم: ${date}\n` +
      `تعداد مهمان: ${guests}\n` +
      `نوع مراسم: ${eventType}` +
      (notes ? `\nتوضیحات: ${notes}` : '');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(message).catch(() => {});
    }

    if (toast) {
      toast.style.display = 'block';
      setTimeout(() => {
        toast.style.display = 'none';
      }, 3500);
    }

    const recipient = '09132782234';
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const separator = isIOS ? '&' : '?';
    const smsUrl = `sms:${recipient}${separator}body=${encodeURIComponent(message)}`;

    window.location.href = smsUrl;
  });
}

