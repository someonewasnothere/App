
function createSound(src) {
    const audio = new Audio(src);
    audio.preload = 'auto';
    return () => {
        const shot = audio.cloneNode();
        shot.play().catch(() => {});
    };
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeText(el, speed=55,{sound=false}={}){
    const fullText=el.dataset.fullText ?? el.textContent.trim();
    el.dataset.fullText = fullText;
    el.textContent = '';
    el.classList.add('reveal','typing');

    for (const char of fullText) {
        el.textContent += char;
        if (sound && char.trim()) playClick();
        await sleep(speed);
    }
    el.classList.remove('typing');
}

async function runHeadingTypewriter(){
    const headings = document.querySelectorAll('h1');
    for (const h1 of headings){
        await typeText(h1, 55, { sound: false });
        await sleep(160);
    }
}
runHeadingTypewriter();

const playClick = createSound('typing.wav');
const playDing = createSound('typewritter ding.wav');

const tagFilter = document.getElementById('tagFilter');
const renderCallbacks = [];

tagFilter.addEventListener('input', () => {
    for (const fn of renderCallbacks) fn();
});

let tagCombo = 0;
const tagComboEl = document.getElementById('tagCombo');

function addTagCombo() {
    tagCombo++;
    tagComboEl.textContent = `Combo: ${tagCombo}`;
}

tagFilter.addEventListener('input', () => {
    for (const fn of renderCallbacks) fn();
    if (tagFilter.value.trim()) addTagCombo();
});

//gets all inputted items and renders them in the list, and displays them
function setupTracker({ formId, inputId, listId, imageInputId, tagInputId, locationInputId }) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    const imageInput = document.getElementById(imageInputId);
    const tagInput = document.getElementById(tagInputId);
    const locationInput = document.getElementById(locationInputId);


    let items = [];

    input.addEventListener('input', () => {
        playClick();
    });
    tagInput.addEventListener('input', () => {
        playClick();
    });

    function render() {
        const activeFilter = tagFilter.value.trim().toLowerCase();
        list.innerHTML = '';

        const visibleItems = activeFilter
            ? items.filter((item) => (item.tag ?? '').toLowerCase().includes(activeFilter))
            : items;

        for (const item of visibleItems) {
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

            row.append(text);

            if (item.tag) {
                const tagBadge = document.createElement('span');
                tagBadge.className = 'item-tag';
                tagBadge.textContent = item.tag;
                tagBadge.addEventListener('click', () => {
                    tagFilter.value = item.tag;
                    addTagCombo();
                    for (const fn of renderCallbacks) fn();
                });
                row.append(tagBadge);
            }

            if (item.location) {
                const locationBadge = document.createElement('span');
                locationBadge.className = 'item-location';
                locationBadge.textContent = item.location;
                row.append(locationBadge);
            }
            row.append(removeBtn);
            list.append(row);
        }
    }

    renderCallbacks.push(render);

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const title = input.value.trim();
        const tag = (tagInput?.value ?? '').trim();
        const location = (locationInput?.value ?? '').trim();
        if (!title) return;

        const file = imageInput.files[0];
        const imageUrl = file ? URL.createObjectURL(file) : "";

        items.push({
            id: crypto.randomUUID(),
            title,
            tag,
            location,
            imageUrl
        });
        if (tag) addTagCombo();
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
    imageInputId: 'imageInput',
    tagInputId: 'shirtTag',
    locationInputId: 'shirtLocation'
});

setupTracker({
    formId: 'pantsForm',
    inputId: 'pantsInput',
    listId: 'pantsList',
    imageInputId: 'pantsimageInput',
    tagInputId: 'pantsTag',
    locationInputId: 'pantsLocation'
});

setupTracker({
    formId: 'miscForm',
    inputId: 'miscInput',
    listId: 'miscList',
    imageInputId: 'miscimageInput',
    tagInputId: 'miscTag',
    locationInputId: 'miscLocation'
});