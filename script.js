document.addEventListener('DOMContentLoaded', () => {

    const taskListToday = document.getElementById('taskListToday');
    const progressFill = document.querySelector('.progress-bar-fill');
    const taskCountSpan = document.querySelector('.tasks-count');

    const createNewTaskBtn = document.querySelector('.create-task-btn');
    const taskNameInput = document.getElementById('taskNameInput');
    const taskDescriptionInput = document.getElementById('taskDescriptionInput');
    const startTimeInput = document.getElementById('startTimeInput');
    const endTimeInput = document.getElementById('endTimeInput');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const nameInputContainer = document.querySelector('.user-name-input-container');
    const toastContainer = document.getElementById('toastContainer');

    let tasks = [];
    let nextId = 1;

    function getTaskCountString(count) {
        if (count === 1) return '1 задача';
        if (count >= 2 && count <= 4) return `${count} задачи`;
        return `${count} задач`;
    }

    function renderTasks() {
        taskListToday.innerHTML = '';
        if (tasks.length === 0) {
            const noTasksMessage = document.createElement('div');
            noTasksMessage.classList.add('no-tasks-message');
            noTasksMessage.innerHTML = '<p>Список задач пуст. Добавьте новую задачу!</p>';
            taskListToday.appendChild(noTasksMessage);
        } else {
            tasks.forEach(task => {
                const taskItem = document.createElement('div');
                taskItem.classList.add('task-item-today');
                if (task.completed) {
                    taskItem.classList.add('completed');
                }

                const taskInfo = document.createElement('div');
                taskInfo.classList.add('task-info');

                const taskTime = document.createElement('div');
                taskTime.classList.add('task-time');
                taskTime.textContent = task.time || '';

                const taskDetails = document.createElement('div');
                taskDetails.classList.add('task-details');

                const taskName = document.createElement('p');
                taskName.classList.add('task-name');
                taskName.textContent = task.description;

                const taskDesc = document.createElement('span');
                taskDesc.classList.add('task-description');
                taskDesc.textContent = '';

                taskDetails.appendChild(taskName);
                taskDetails.appendChild(taskDesc);

                taskInfo.appendChild(taskTime);
                taskInfo.appendChild(taskDetails);

                const taskActions = document.createElement('div');
                taskActions.classList.add('task-actions-today');

                const statusIcon = document.createElement('i');
                statusIcon.classList.add('fas');
                if (task.completed) {
                    statusIcon.classList.add('fa-check', 'task-icon-completed');
                } else {
                    statusIcon.classList.add('fa-square', 'task-icon-incomplete');
                }
                statusIcon.addEventListener('click', () => toggleTaskCompletion(task.id));

                const deleteIcon = document.createElement('i');
                deleteIcon.classList.add('fas', 'fa-trash-alt', 'delete-task-icon');
                deleteIcon.addEventListener('click', () => deleteTask(task.id));

                taskActions.appendChild(statusIcon);
                taskActions.appendChild(deleteIcon);

                taskItem.appendChild(taskInfo);
                taskItem.appendChild(taskActions);

                taskListToday.appendChild(taskItem);
            });
        }
        updateProgress();
    }

    function toggleTaskCompletion(taskId) {
        tasks = tasks.map(task => {
            if (task.id === taskId) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        renderTasks();
    }

    function deleteTask(taskId) {
        if (confirm('Вы уверены, что хотите удалить эту задачу?')) {
            tasks = tasks.filter(task => task.id !== taskId);
            renderTasks();
            showToast('Задача удалена!', 'success');
        }
    }

    function updateProgress() {
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

        progressFill.style.width = `${progressPercentage}%`;
        document.querySelector('.progress-percentage').textContent = `${Math.round(progressPercentage)}%`;
        taskCountSpan.textContent = getTaskCountString(totalTasks);
    }

    function showToast(message, type) {
        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-times-circle'}"></i> ${message}`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    createNewTaskBtn.addEventListener('click', () => {
        const taskName = taskNameInput.value.trim();
        const taskDescription = taskDescriptionInput.value.trim();
        const startTime = startTimeInput.value;
        const endTime = endTimeInput.value;

        if (!taskName) {
            alert('Пожалуйста, введите название задачи.');
            return;
        }

        const timeInterval = startTime && endTime ? `${startTime} - ${endTime}` : '';

        const newTask = {
            id: nextId++,
            description: taskName,
            time: timeInterval,
            completed: false
        };
        tasks.push(newTask);
        renderTasks();

        showToast('Задача успешно добавлена!', 'success');

        taskNameInput.value = '';
        taskDescriptionInput.value = '';
        startTimeInput.value = '';
        endTimeInput.value = '';
    });

    renderTasks();
});