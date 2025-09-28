const input = document.getElementById('item-input')
const button = document.querySelector('.btn')
const list = document.getElementById('item-list')
const listItem = document.querySelectorAll('li')

// adding item
    button.addEventListener('click', function Add(e) {
        const inputValue = document.getElementById('item-input').value
        e.preventDefault();
        if (e.type === 'click') {
            const item = document.createElement('li')
            item.innerHTML = `${inputValue}
          <button class="remove-item btn-link text-red">
            <i class="fa-solid fa-xmark"></i>
          </button>`
            list.append(item)
        } else if (e.key == 'Enter' ) {
            list.append(item)
        }
    })

// removing item
const removeBtn = document.querySelector('.remove-item');
removeBtn.addEventListener('click', function removeItem(e) {
    e.preventDefault();
    if (e.type === 'click') {
        removeBtn.parentElement.remove()
    }
})
