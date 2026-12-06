const navigation = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const dropdowns = [...document.querySelectorAll('.nav-dropdown')];
const hoverAvailable = matchMedia('(min-width: 1001px) and (hover: hover) and (pointer: fine)');

function closeDropdowns(except) {
  dropdowns.forEach(dropdown => {
    if (dropdown !== except) dropdown.open = false;
  });
}

dropdowns.forEach(dropdown => {
  const item = dropdown.closest('.nav-item');
  dropdown.addEventListener('toggle', () => {
    if (dropdown.open) closeDropdowns(dropdown);
  });
  item.addEventListener('mouseenter', () => {
    if (hoverAvailable.matches) {
      closeDropdowns(dropdown);
      dropdown.open = true;
    }
  });
  item.addEventListener('mouseleave', () => {
    if (hoverAvailable.matches && !item.contains(document.activeElement)) dropdown.open = false;
  });
  item.addEventListener('focusout', event => {
    if (!item.contains(event.relatedTarget) && !(hoverAvailable.matches && item.matches(':hover'))) dropdown.open = false;
  });
});

menuToggle.addEventListener('click', () => {
  const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(opening));
  navigation.classList.toggle('is-open', opening);
  if (!opening) closeDropdowns();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openDropdown = dropdowns.find(dropdown => dropdown.open);
  if (openDropdown) {
    closeDropdowns();
    openDropdown.querySelector('summary').focus();
  } else if (menuToggle.getAttribute('aria-expanded') === 'true') {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    menuToggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeDropdowns();
});

document.documentElement.classList.add('has-js');
menuToggle.hidden = false;
