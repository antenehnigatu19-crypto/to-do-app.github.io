const progressLine = document.querySelector(`#progress`);
const progressCount = document.getElementById(`count`);
const input = document.getElementById(`input`);
const addButton = document.getElementById(`add-btn`);
const taskArea = document.getElementById(`task-area`);
const emptyImage = taskArea.querySelector(`img`);
const alertElement = document.querySelector(`.alert-con`);


let completedTask = 0;

addButton.addEventListener(`click`, addTask);
window.addEventListener(`keypress`, (pressed) => {
    if (pressed.key == `Enter`) {
        addTask()
    }
});

function addTask() {

    const taskContent = `
                <input type="checkbox" id="checkbox" onclick="doneTask()" >
                <span id="task-text">
                ${input.value}
                </span>
                <button class="edit-btn" onclick="editTask()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="46" height="46" viewBox="0 0 46 46" fill="none">
                        <path d="M16.3333 37.3333L11 32L16.3333 26.6666" stroke="white" stroke-width="2.66667"
                            stroke-linecap="round" stroke-linejoin="round" />
                        <path
                            d="M35 23.9999V26.6665C35 28.081 34.4381 29.4376 33.4379 30.4378C32.4377 31.438 31.0812 31.9999 29.6667 31.9999H11"
                            stroke="white" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M29.6667 7.99988L35 13.3332L29.6667 18.6665" stroke="white" stroke-width="2.66667"
                            stroke-linecap="round" stroke-linejoin="round" />
                        <path
                            d="M11 21.3333V18.6666C11 17.2521 11.5619 15.8955 12.5621 14.8953C13.5623 13.8952 14.9188 13.3333 16.3333 13.3333H35"
                            stroke="white" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
                <button class="remove-btn" onclick="removeTask()">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" style="fill: #fff;"/></svg>
                </button>
`;

    if (input.value.length > 2) {
        let task = document.createElement(`li`);
        task.innerHTML = taskContent;
        taskArea.appendChild(task);
        input.value = ``;
        emptyImage.style.display = `none`;
        progressCount.innerHTML = `${completedTask} / ${taskArea.children.length - 1}`;
    }
    progressLevel();
}

function doneTask() {
    let nrTask = taskArea.children.length - 1;
    const editBtn = event.target.parentElement.querySelector(`.edit-btn`);
    const isChecked = event.target.checked;
    if (isChecked == true) {
        completedTask++;
        progressCount.innerHTML = `${completedTask} / ${nrTask} `;
        editBtn.classList.add(`disable-btn`);

    } else {
        completedTask--;
        progressCount.innerHTML = `${completedTask} / ${nrTask}`;
        editBtn.classList.remove(`disable-btn`);
    }
    progressLevel()

}

function progressLevel() {
    let nrTask = taskArea.children.length - 1;
    let percent = Math.floor(completedTask / nrTask * 100);
    progressLine.style.width = percent + `%`;

    setTimeout(() => {

        if (percent == 100) {
            alertElement.style.display = `flex`;
        }
    }, 1000);
}

function editTask() {
    event.stopPropagation()
    const editText = event.target.previousElementSibling.textContent;
    input.value = editText.trim();
    event.target.parentElement.remove()
    updateProgressBar()
}

function removeTask() {
    event.target.parentElement.remove();
    updateProgressBar();
}

function updateProgressBar() {
    let isTaskChecked = event.target.parentElement.querySelector(`input`).checked;
    if (isTaskChecked == true) {
        progressCount.innerHTML = `${completedTask -= 1} / ${taskArea.children.length -= 1}`;
    } else {
        progressCount.innerHTML = `${completedTask} / ${taskArea.children.length -= 1}`;

    }
    progressLevel();
}

function previewTaskList() {
    alertElement.style.display = `none`
}

function nextTaskList(){
    window.navigation.reload()
}