
const categoriesDropdown = document.getElementById('categoriesDropdown');
const categoriesMenu = document.getElementById('categoriesMenu');

categoriesDropdown.addEventListener('click', (e) => {
    e.stopPropagation(); 
    categoriesMenu.classList.toggle('visible');
    console.log('Категориялар Dropdown ауыстырылды.');
});

document.addEventListener('click', (e) => {
    if (categoriesMenu.classList.contains('visible') && !categoriesDropdown.contains(e.target)) {
        categoriesMenu.classList.remove('visible');
        console.log('Dropdown сырты басылды, мәзір жабылды.');
    }
});