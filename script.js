if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
        {
            name: 'Мойки',
            hasChildren: true,
            items: [
            {
                name: 'Ulgran',
                hasChildren: true,
                items: [
                    { name: 'Smth', hasChildren: false, items: [] },
                    { name: 'Smth', hasChildren: false, items: [] }
                ]
            },
            { name: 'Vigro Mramor', hasChildren: false, items: [] },
            {
                name: 'Handmade',
                hasChildren: true,
                items: [
                    { name: 'Smth', hasChildren: false, items: [] },
                    { name: 'Smth', hasChildren: false, items: [] }
                ]
            },
            { name: 'Vigro Glass', hasChildren: false, items: [] }
            ]
        },
        {
            name: 'Фильтры',
            hasChildren: true,
            items: [
            {
                name: 'Ulgran',
                hasChildren: true,
                items: [
                    { name: 'Smth', hasChildren: false, items: [] },
                    { name: 'Smth', hasChildren: false, items: [] }
                ]
            },
            { name: 'Vigro Mramor', hasChildren: false, items: [] }
            ]
        }
        ]
    }


    const items = new ListItems(document.getElementById('list-items'), data)

    items.render()
    items.init()

    function ListItems(el, data) {
        this.el = el;
        this.data = data;

        // Всплытие: один обработчик на весь контейнер.
        // Клик по стрелке любого раздела «всплывает» до this.el,
        // а closest находит, какой именно раздел нужно раскрыть/свернуть.
        // Так работает и для элементов, которые добавил render().
        this.init = function () {
            this.el.addEventListener('click', event => {
                const arrow = event.target.closest('[data-open]')

                if (!arrow) {
                    return
                }

                this.toggleItems(arrow.closest('[data-parent]'))
            })
        }

        this.render = function () {
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data))
        }

        // Рекурсия: раздел с вложенностью. Для каждого элемента из data.items
        // решаем: если у него есть дети — снова вызываем renderParent,
        // если нет — renderChildren. Возвращает HTML раздела целиком.
        this.renderParent = function (data) {
            let childrenHtml = ''

            for (let i = 0; i < data.items.length; i++) {
                const item = data.items[i]

                if (item.hasChildren) {
                    childrenHtml += this.renderParent(item)
                } else {
                    childrenHtml += this.renderChildren(item)
                }
            }

            return `
            <div class="list-item list-item_open" data-parent>
                <div class="list-item__inner">
                    <img class="list-item__arrow" src="img/chevron-down.png" alt="chevron-down" data-open>
                    <img class="list-item__folder" src="img/folder.png" alt="folder">
                    <span>${data.name}</span>
                </div>
                <div class="list-item__items">
                    ${childrenHtml}
                </div>
            </div>
            `
        }

        // Элемент без вложенности: стрелка скрыта (место под неё остаётся),
        // data-open и data-parent нет, поэтому он не раскрывается
        this.renderChildren = function (data) {
            return `
            <div class="list-item">
                <div class="list-item__inner">
                    <img class="list-item__arrow list-item__arrow_hidden" src="img/chevron-down.png" alt="">
                    <img class="list-item__folder" src="img/folder.png" alt="folder">
                    <span>${data.name}</span>
                </div>
            </div>
            `
        }

        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open')
        }
    }

}
