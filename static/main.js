// Confirmation before deleting a task
function confirmDelete(event, taskTitle) {
    const confirmed = confirm(`Êtes-vous sûr de vouloir supprimer la tâche "${taskTitle}" ?`);
    if (!confirmed) {
        event.preventDefault();
        return false;
    }
    return true;
}

// Form validation for add task
document.addEventListener('DOMContentLoaded', function() {
    const addTaskForm = document.getElementById('addTaskForm');
    const editTaskForm = document.getElementById('editTaskForm');
    
    // Validate add task form
    if (addTaskForm) {
        addTaskForm.addEventListener('submit', function(event) {
            const titleInput = document.getElementById('taskTitle');
            const errorMessage = document.getElementById('titleError');
            const title = titleInput.value.trim();
            
            if (!title) {
                event.preventDefault();
                errorMessage.textContent = 'Le titre de la tâche ne peut pas être vide';
                titleInput.style.borderColor = 'var(--danger)';
                titleInput.focus();
                return false;
            } else {
                errorMessage.textContent = '';
                titleInput.style.borderColor = '';
            }
        });
        
        // Clear error on input
        const titleInput = document.getElementById('taskTitle');
        titleInput.addEventListener('input', function() {
            const errorMessage = document.getElementById('titleError');
            errorMessage.textContent = '';
            titleInput.style.borderColor = '';
        });
    }
    
    // Validate edit task form
    if (editTaskForm) {
        editTaskForm.addEventListener('submit', function(event) {
            const titleInput = document.getElementById('taskTitle');
            const errorMessage = document.getElementById('titleError');
            const title = titleInput.value.trim();
            
            if (!title) {
                event.preventDefault();
                errorMessage.textContent = 'Le titre de la tâche ne peut pas être vide';
                titleInput.style.borderColor = 'var(--danger)';
                titleInput.focus();
                return false;
            } else {
                errorMessage.textContent = '';
                titleInput.style.borderColor = '';
            }
        });
        
        // Clear error on input
        const titleInput = document.getElementById('taskTitle');
        titleInput.addEventListener('input', function() {
            const errorMessage = document.getElementById('titleError');
            errorMessage.textContent = '';
            titleInput.style.borderColor = '';
        });
    }
    
    // Real-time search filter
    const searchInput = document.getElementById('searchInput');
    const taskList = document.getElementById('taskList');
    
    if (searchInput && taskList) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const tasks = taskList.querySelectorAll('.task-item');
            let visibleCount = 0;
            
            tasks.forEach(function(task) {
                const taskTitle = task.getAttribute('data-task-title');
                
                if (taskTitle.includes(searchTerm)) {
                    task.classList.remove('hidden');
                    task.style.display = '';
                    visibleCount++;
                } else {
                    task.classList.add('hidden');
                    task.style.display = 'none';
                }
            });
            
            // Show message if no tasks found
            let noResultsMsg = document.getElementById('noResultsMessage');
            
            if (visibleCount === 0 && searchTerm !== '') {
                if (!noResultsMsg) {
                    noResultsMsg = document.createElement('div');
                    noResultsMsg.id = 'noResultsMessage';
                    noResultsMsg.className = 'empty-state';
                    noResultsMsg.innerHTML = `
                        <div class="empty-icon">🔍</div>
                        <h3>Aucune tâche trouvée</h3>
                        <p>Essayez avec d'autres mots-clés</p>
                    `;
                    taskList.parentElement.appendChild(noResultsMsg);
                }
            } else {
                if (noResultsMsg) {
                    noResultsMsg.remove();
                }
            }
        });
    }
    
    // Auto-hide flash messages after 5 seconds
    const flashMessages = document.querySelectorAll('.flash');
    flashMessages.forEach(function(flash) {
        setTimeout(function() {
            flash.style.opacity = '0';
            flash.style.transform = 'translateY(-20px)';
            setTimeout(function() {
                flash.remove();
            }, 300);
        }, 5000);
    });
    
    // Add animation to tasks when page loads
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach(function(item, index) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(function() {
            item.style.transition = 'all 0.3s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 50);
    });
});