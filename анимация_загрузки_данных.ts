const loader = document.getElementById('loader');
const items = document.getElementById('items');

function renderItems(valutes) {
  let itemsHTML = '';

  for (const key in valutes) {
    if (Object.prototype.hasOwnProperty.call(valutes, key)) {
      itemsHTML += `
        <div class="item">
          <div class="item__code">${valutes[key].CharCode}</div>
          <div class="item__value">${valutes[key].Value}</div>
          <div class="item__currency">руб.</div>
        </div>
      `;
    }
  }

  items.innerHTML = itemsHTML;
}

const savedCourses = localStorage.getItem('courses');

if (savedCourses) {
  renderItems(JSON.parse(savedCourses));
  loader.classList.remove('loader_active');
}

const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
xhr.send();

xhr.addEventListener('load', function () {
  const response = JSON.parse(xhr.responseText);
  const valutes = response.response.Valute;

  renderItems(valutes);
  localStorage.setItem('courses', JSON.stringify(valutes));
  loader.classList.remove('loader_active');
});
