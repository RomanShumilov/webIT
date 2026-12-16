const tree = document.getElementById('tree');

function createItem(data) {
  const li = document.createElement('li');
  li.className = 'tree__item';

  const row = document.createElement('div');
  row.className = 'tree__row';

  const arrow = document.createElement('span');
  arrow.className = 'tree__arrow';

  const icon = document.createElement('span');
  icon.className = 'tree__icon';

  const name = document.createElement('span');
  name.className = 'tree__name';
  name.textContent = data.title;

  row.append(arrow, icon, name);
  li.append(row);

  if (data.children && data.children.length > 0) {
    li.classList.add('tree__item--parent', /*'tree__item--open'*/);

    const list = document.createElement('ul');
    list.className = 'tree__list';
    for (let i = 0; i < data.children.length; i++) {
      list.append(createItem(data.children[i]));
    }
    li.append(list);
  }

  return li;
}

for (let i = 0; i < menuData.length; i++) {
  tree.append(createItem(menuData[i]));
}

tree.addEventListener('click', function (event) {
  const row = event.target.closest('.tree__row');
  if (!row) {
    return;
  }

  const item = row.parentElement; 
  if (item.classList.contains('tree__item--parent')) {
    item.classList.toggle('tree__item--open');
  }
});
