document.getElementById('year').textContent = new Intl.DateTimeFormat('en-LK', {year: 'numeric', timeZone: 'Asia/Colombo'}).format(new Date());
