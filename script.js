document.querySelectorAll('nav ul li').forEach(li => {
  li.addEventListener('click', function() {
    document.querySelectorAll('nav ul li').forEach(item => item.classList.remove('active'));
    this.classList.add('active');
  });
});

document.querySelectorAll('.connect-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    alert('Thank you for connecting!');
  });
});