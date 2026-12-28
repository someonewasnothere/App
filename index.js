
const form=document.getElementById('shirtForm');
const input = document.getElementById('shirtInput');
const list = document.getElementById('shirtList');

let items = [];

function render(){
    list.innerHTML = '';
    for (const item of items) {
        const row = document.createElement('div');
        row.className = 'item-row';

        const text = document.createElement('span');
        text.textContent = item.title;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => {
            items = items.filter((entry) => entry.id !== item.id);
            render();
        });

        row.append(text, removeBtn);
        list.append(row);
    }
}


form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    items.push({
        id: crypto.randomUUID(),
        title
    });
    form.reset();
    input.focus();
    render();
});