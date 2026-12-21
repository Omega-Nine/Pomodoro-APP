import './style.css';
import { createTask } from './task.js';
import { addTask, getTaskById, updateTask, deleteTask, restoreTask, getActiveTasks, getDeletedTasks, completeTask, reopenTask } from './taskStorage.js';

function renderTasks() {
    taskContainer.replaceChildren();
    const taskList = getActiveTasks();

    for(const task of taskList) {
        const divTask = document.createElement('div');
        divTask.classList.add('task-card');

        const divText = document.createElement('div');
        divText.classList.add('task-text');

        const buttonsContainer = document.createElement('div');
        buttonsContainer.classList.add('task-actions');

        const divTaskMeta = document.createElement('div');
        divTaskMeta.classList.add('task-meta');

        const spanTitle = document.createElement('span');
        spanTitle.textContent = task.title;
        spanTitle.classList.add('task-title');

        const spanPriority = document.createElement('span');
        spanPriority.textContent = task.priority;
        spanPriority.classList.add('task-priority');
        spanPriority.classList.add(`priority-${task.priority}`);

        const buttonEdit = document.createElement('button');
        buttonEdit.textContent = 'Edit';
        buttonEdit.classList.add('edit-btn');
        
        const buttonDelete = document.createElement('button');
        buttonDelete.textContent = 'Delete';
        buttonDelete.classList.add('delete-btn');

        const buttonComplete = document.createElement('button');
        buttonComplete.classList.add('complete-btn');

        divText.append(spanTitle);

        if(task.completedAt === null) {
            buttonComplete.textContent = 'Complete';
        } else{
            spanTitle.classList.add('completed');
            buttonComplete.textContent = 'Reopen';
        }

        if(task.description !== null) {
            const pDescription = document.createElement('p');
            pDescription.textContent = task.description;
            pDescription.classList.add('task-description');
            divText.append(pDescription);
        }

        if(task.deadline !== null) {
            const pDeadline = document.createElement('p');
            pDeadline.textContent = `Deadline: ${task.deadline}`;
            pDeadline.classList.add('task-deadline');
            divTaskMeta.append(pDeadline);
        }

        if(task.plannedPomodoros !== null) {
            const pPlannedPomodoros = document.createElement('p');
            pPlannedPomodoros.textContent = `${task.plannedPomodoros} 🍅`;
            divTaskMeta.append(pPlannedPomodoros);
        }

        if(task.scheduledFor !== null) {
            const pScheduledFor = document.createElement('p');
            pScheduledFor.textContent = `Planned: ${task.scheduledFor}`;
            divTaskMeta.append(pScheduledFor);
        }

        buttonEdit.addEventListener('click', function() {
            editingTaskId = task.id;
            taskForm.elements.namedItem('title').value = task.title;
            taskForm.elements.namedItem('description').value = task.description ?? '';
            taskForm.elements.namedItem('priority').value = task.priority;
            taskForm.elements.namedItem('deadline').value = task.deadline ?? '';
            taskForm.elements.namedItem('scheduledFor').value = task.scheduledFor ?? '';
            taskForm.elements.namedItem('plannedPomodoros').value = task.plannedPomodoros ?? '';
            dialogTitle.textContent = 'Edit task';
            createButton.textContent = 'Save';
            taskDialog.showModal();
        });
        

        buttonDelete.addEventListener('click', function() {
            deleteTask(task.id);
            renderTasks();
        });

        buttonComplete.addEventListener('click', function() {
            if(task.completedAt === null) {
                completeTask(task.id);
            } else{
                reopenTask(task.id);
            }

            renderTasks();
        });
        
        divText.append(divTaskMeta);
        buttonsContainer.append(buttonComplete, buttonDelete, buttonEdit);
        divTask.append(divText, spanPriority, buttonsContainer);
        taskContainer.append(divTask);
    };
}


const taskContainer = document.querySelector('#task-list');
const addButton = document.querySelector('#add-task-btn');
const taskDialog = document.querySelector('#task-dialog');
const cancelButton = document.querySelector('#task-btn-cancel');
const taskForm = document.querySelector('#task-form-create');
const dialogTitle = document.querySelector('#dialog-title');
const createButton = document.querySelector('#task-btn-create');
const errorMessage = document.querySelector('#error');
let editingTaskId = null;

addButton.addEventListener('click', function() {
    editingTaskId = null;
    taskForm.reset();
    dialogTitle.textContent = 'Add task';
    createButton.textContent = 'Create';
    taskDialog.showModal();
});

cancelButton.addEventListener('click', function() {
    taskDialog.close();
});

taskDialog.addEventListener('close', function() {
    errorMessage.textContent = "";
});

taskForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(taskForm);
    try{
        const taskData = Object.fromEntries(formData);
        if(editingTaskId === null) {
            const task = createTask(taskData);
            addTask(task);
        } else{
            const updatedTask = updateTask(editingTaskId, taskData);
            if(updatedTask === null) {
                throw new Error("Task not found.")
            }
        }
        
        renderTasks();
        taskForm.reset();
        taskDialog.close();
    } catch(err) {
        errorMessage.textContent = err.message;
    }
});











