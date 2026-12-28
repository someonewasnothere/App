
function createSound(src) {
    const audio = new Audio(src);
    audio.preload = 'auto';
    return () => {
        const shot = audio.cloneNode();
        shot.play().catch(() => {});
    };
}

const playClick = createSound('typing.wav');
const playDing = createSound('typewritter ding.wav');

function setupTracker({ formId, inputId, listId, imageInputId }) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    const imageInput = document.getElementById(imageInputId);

    let items = [];

    input.addEventListener('input', () => {
        playClick();
    });

    function render() {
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
            }

            const text = document.createElement('span');
            text.textContent = item.title;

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
        playDing();
        form.reset();
        input.focus();
        render();
    });
};

setupTracker({
    formId: 'shirtForm',
    inputId: 'shirtInput',
    listId: 'shirtList',
    imageInputId: 'imageInput'
});

setupTracker({
    formId: 'pantsForm',
    inputId: 'pantsInput',
    listId: 'pantsList',
    imageInputId: 'pantsimageInput'
});