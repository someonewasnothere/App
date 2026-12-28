
const form=document.getElementById('shirtForm');
const input = document.getElementById('shirtInput');
const list = document.getElementById('shirtList');
const imageInput = document.getElementById('imageInput');

//holds a collection of every item added to list(text, image, or both)
let items = [];

//adds the inpputed items into the list now (text, image, or both)
function render(){
    list.innerHTML = '';
    for (const item of items) {
        const row = document.createElement('div');
        row.className = 'item-row';

        if (item.imageUrl) {
            const img = document.createElement('img');
            img.className = 'item-image';
            img.src = item.imageUrl;
            img.alt = item.title;
            row.append(img);
        };

        const text = document.createElement('span');
        text.textContent = item.title;

        //remove button that is with each element in the list, when clicked deletes the item obviously
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => {
            if (item.imageUrl) URL.revokeObjectURL(item.imageUrl);
            items = items.filter((entry) => entry.id !== item.id);
            render();
        });

        row.append(text, removeBtn);
        list.append(row);
    }
}


//waits for the submit button to be clicked and updates the page with the item
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;

    const file = imageInput.files[0];
    const imageUrl = file ? URL.createObjectURL(file) : "";

    items.push({
        id: crypto.randomUUID(),
        title,
        imageUrl
    });
    form.reset();
    input.focus();
    render();
});