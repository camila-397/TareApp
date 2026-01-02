// Variables globales
let tasks = [];

// Obtener elementos del DOM
const taskForm = document.getElementById('taskForm');

const taskName = document.getElementById('taskName');
const dueDate = document.getElementById('dueDate');
const priority = document.getElementById('priority');

const taskList = document.getElementById('taskList');
const filterPriority = document.getElementById('filterPriority');

// Función para agregar una tarea
function addTask(event) {
    event.preventDefault();

    // Capturar los datos del formulario
    const name = taskName.value.trim();
    const date = dueDate.value;
    const priorityLevel = priority.value;

    if (name && date && priorityLevel) {
        const newTask = {
            id: Date.now(),
            name,
            date,
            priority: priorityLevel,
            completed: false,
        };

        tasks.push(newTask);
        renderTasks();
        taskForm.reset();
    } else {
        alert("Por favor complete todos los campos.");
    }
}

// Función para marcar tarea como completada
function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// Función para eliminar tarea
function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    renderTasks();
}

// Función para filtrar tareas
function filterTasks() {
    const filter = filterPriority.value;
    const filteredTasks = tasks.filter(task => {
        return !filter || task.priority === filter;
    });
    renderTasks(filteredTasks);
}

// Función para renderizar la lista de tareas
function renderTasks(filteredTasks = tasks) {
    taskList.innerHTML = '';
    
    filteredTasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.classList.add('list-group-item', `priority-${task.priority}`);
        if (task.completed) taskItem.classList.add('completed');
        
        taskItem.innerHTML = `
            <div class="tarea">
                <span>
                    <strong>${task.name}</strong> 
                    <small>(Vencimiento: ${task.date})</small>
                </span>
                <div class='botones'>
                    <button class="btn-completada" onclick="toggleTaskCompletion(${task.id})">
                        ${task.completed ? 'Reabrir' : 'Completada'}
                    </button>
                    <i title="Eliminar" class="fa-solid fa-trash btn-eliminar" onclick="deleteTask(${task.id})"></i>
                    
                </div>
            </div>
        `;

        taskList.appendChild(taskItem);
    });
}

// Event listeners
taskForm.addEventListener('submit', addTask);
filterPriority.addEventListener('change', filterTasks);

// Renderizar tareas inicialmente
renderTasks();


