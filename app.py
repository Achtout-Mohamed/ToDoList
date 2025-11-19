from flask import Flask, render_template, request, redirect, url_for, flash
import json
import os

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-this'

TASKS_FILE = 'tasks.json'

def load_tasks():
    """Load tasks from JSON file"""
    if os.path.exists(TASKS_FILE):
        with open(TASKS_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

def save_tasks(tasks):
    """Save tasks to JSON file"""
    with open(TASKS_FILE, 'w', encoding='utf-8') as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

def get_next_id(tasks):
    """Get next available task ID"""
    if not tasks:
        return 1
    return max(task['id'] for task in tasks) + 1

@app.route('/')
def index():
    """Main page displaying all tasks"""
    tasks = load_tasks()
    return render_template('index.html', tasks=tasks)

@app.route('/add', methods=['POST'])
def add():
    """Add a new task"""
    title = request.form.get('title', '').strip()
    priority = request.form.get('priority', 'normale')
    
    if not title:
        flash('Le titre de la tâche ne peut pas être vide', 'error')
        return redirect(url_for('index'))
    
    tasks = load_tasks()
    new_task = {
        'id': get_next_id(tasks),
        'title': title,
        'done': False,
        'priority': priority
    }
    tasks.append(new_task)
    save_tasks(tasks)
    
    flash('Tâche ajoutée avec succès', 'success')
    return redirect(url_for('index'))

@app.route('/done/<int:task_id>')
def done(task_id):
    """Mark a task as done"""
    tasks = load_tasks()
    
    for task in tasks:
        if task['id'] == task_id:
            task['done'] = not task['done']
            save_tasks(tasks)
            status = 'terminée' if task['done'] else 'non terminée'
            flash(f'Tâche marquée comme {status}', 'success')
            break
    
    return redirect(url_for('index'))

@app.route('/delete/<int:task_id>')
def delete(task_id):
    """Delete a task"""
    tasks = load_tasks()
    tasks = [task for task in tasks if task['id'] != task_id]
    save_tasks(tasks)
    
    flash('Tâche supprimée avec succès', 'success')
    return redirect(url_for('index'))

@app.route('/edit/<int:task_id>', methods=['GET', 'POST'])
def edit(task_id):
    """Edit an existing task"""
    tasks = load_tasks()
    task = next((t for t in tasks if t['id'] == task_id), None)
    
    if not task:
        flash('Tâche introuvable', 'error')
        return redirect(url_for('index'))
    
    if request.method == 'POST':
        new_title = request.form.get('title', '').strip()
        new_priority = request.form.get('priority', 'normale')
        
        if not new_title:
            flash('Le titre ne peut pas être vide', 'error')
            return render_template('edit.html', task=task)
        
        task['title'] = new_title
        task['priority'] = new_priority
        save_tasks(tasks)
        
        flash('Tâche modifiée avec succès', 'success')
        return redirect(url_for('index'))
    
    return render_template('edit.html', task=task)

if __name__ == '__main__':
    app.run(debug=True)