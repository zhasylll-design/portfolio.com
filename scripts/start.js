const form = document.getElementById('project_form');
const thumbnail = document.getElementById('project_thumbnail');

projects = []

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('project_name').value;
    const description = document.getElementById('project_description').value;
    const category = document.getElementById('project_category').value;
    const skills = document.getElementById("project_skills").value;
    const photo = thumbnail.files[0];

    projects.push({
        name: name,
        description: description,
        category: category,
        skills: skills,
        photo: photo,
    })

    window.location.href = './projects.html';
})

let photoURL = null;

thumbnail.addEventListener('change', () => {
    const photo = thumbnail.files[0];
    if (!photo) return;

    if (!photo.type.startsWith("image/")) {
        alert("Please select an image.");
        photoInput.value = "";
        return;
    }

    if (photoURL) URL.revokeObjectURL(photoURL);
    photoURL = URL.createObjectURL(photo);

    const label = document.querySelector(".upload");
    const preview = document.createElement('img');

    label.replaceChildren();
    label.className = 'upload';

    preview.src = photoURL;
    preview.style.height = '100px';
    preview.style.width = 'auto';

    label.append(preview);

    const delete_btn = document.createElement('button');
    
    delete_btn.classList.add('delete_btn');

    label.append(delete_btn);

    delete_btn.addEventListener('click', () => {
        label.replaceChildren();

        const plus = document.createElement('span');
        const click = document.createElement('p');
        const small = document.createElement('small');

        plus.textContent = '+';
        click.textContent = 'Click to upload an image';
        small.textContent = 'PNG, JPG or WEBP(max 5MB)';

        label.append(plus, click, small);
        label.classList.add('hover');
    })
})

