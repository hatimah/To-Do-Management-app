import React, { useState, useEffect } from 'react';
import { Briefcase, User, ShoppingCart, Heart, DollarSign, Grid, Sparkles } from 'lucide-react';

const CATEGORIES = [
  { id: 'work', name: 'Work', icon: Briefcase, color: 'bg-blue-500', lightColor: 'bg-blue-50', borderColor: 'border-blue-500', textColor: 'text-blue-600' },
  { id: 'personal', name: 'Personal', icon: User, color: 'bg-green-500', lightColor: 'bg-green-50', borderColor: 'border-green-500', textColor: 'text-green-600' },
  { id: 'shopping', name: 'Shopping', icon: ShoppingCart, color: 'bg-purple-500', lightColor: 'bg-purple-50', borderColor: 'border-purple-500', textColor: 'text-purple-600' },
  { id: 'health', name: 'Health', icon: Heart, color: 'bg-red-500', lightColor: 'bg-red-50', borderColor: 'border-red-500', textColor: 'text-red-600' },
  { id: 'spiritual', name: 'Spiritual', icon: Sparkles, color: 'bg-indigo-500', lightColor: 'bg-indigo-50', borderColor: 'border-indigo-500', textColor: 'text-indigo-600' },
  { id: 'finance', name: 'Finance', icon: DollarSign, color: 'bg-yellow-500', lightColor: 'bg-yellow-50', borderColor: 'border-yellow-500', textColor: 'text-yellow-600' },
  { id: 'other', name: 'Other', icon: Grid, color: 'bg-gray-500', lightColor: 'bg-gray-50', borderColor: 'border-gray-500', textColor: 'text-gray-600' }
];

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('work');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todo-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === '') return;
    
    const task = {
      id: Date.now(),
      text: newTask,
      category: selectedCategory,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
    setEditCategory(task.category);
  };

  const saveEdit = () => {
    if (editText.trim() === '') return;
    
    setTasks(tasks.map(task => 
      task.id === editingId ? { ...task, text: editText, category: editCategory } : task
    ));
    setEditingId(null);
    setEditText('');
    setEditCategory('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditCategory('');
  };

  const getCategoryById = (id) => CATEGORIES.find(cat => cat.id === id) || CATEGORIES[0];

  const getTasksByCategory = (categoryId) => {
    return tasks.filter(task => task.category === categoryId);
  };

  const filteredTasks = filterCategory === 'all' 
    ? tasks 
    : tasks.filter(task => task.category === filterCategory);

  const getCategoryStats = (categoryId) => {
    const categoryTasks = getTasksByCategory(categoryId);
    return categoryTasks.length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Listify – Plan, Do, Smile.</h1>
          <p className="text-gray-500 mt-2">Organize your tasks by category</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Categories */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Categories</h2>
            
            {/* Category Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 mb-6">
              <button
                onClick={() => setFilterCategory('all')}
                className={`p-4 rounded-lg text-left transition-all ${
                  filterCategory === 'all'
                    ? 'bg-gray-800 text-white shadow-lg'
                    : 'bg-white hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">All Tasks</div>
                    <div className={`text-sm ${filterCategory === 'all' ? 'text-gray-300' : 'text-gray-500'}`}>
                      {tasks.length} tasks
                    </div>
                  </div>
                </div>
              </button>

              {CATEGORIES.map(category => {
                const Icon = category.icon;
                const count = getCategoryStats(category.id);
                return (
                  <button
                    key={category.id}
                    onClick={() => setFilterCategory(category.id)}
                    className={`p-4 rounded-lg text-left transition-all ${
                      filterCategory === category.id
                        ? `${category.lightColor} border-2 ${category.borderColor} shadow-lg`
                        : 'bg-white hover:shadow-md border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`${category.color} p-2 rounded-lg`}>
                          <Icon className="text-white" size={20} />
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{category.name}</div>
                          <div className="text-sm text-gray-500">{count} tasks</div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Content - Tasks */}
          <div className="lg:col-span-2">
            {/* Add Task Section */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h3 className="text-sm font-medium text-gray-600 mb-3">Add New Task</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                  placeholder="What needs to be done?"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              {/* Category Selection */}
              <div className="flex gap-2 flex-wrap mb-3">
                {CATEGORIES.map(category => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                        selectedCategory === category.id
                          ? `${category.color} text-white shadow-md`
                          : `${category.lightColor} ${category.textColor} hover:shadow-sm`
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-sm font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={addTask}
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Add Task
              </button>
            </div>

            {/* Task List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {filterCategory === 'all' ? 'All Tasks' : getCategoryById(filterCategory).name}
                </h2>
                <div className="text-sm text-gray-500">
                  {filteredTasks.filter(t => !t.completed).length} of {filteredTasks.length} remaining
                </div>
              </div>

              {filteredTasks.length === 0 ? (
                <div className="text-center py-12 text-gray-400 bg-white rounded-lg">
                  No tasks in this category yet!
                </div>
              ) : (
                filteredTasks.map(task => {
                  const category = getCategoryById(task.category);
                  const Icon = category.icon;
                  
                  return (
                    <div
                      key={task.id}
                      className={`bg-white rounded-lg shadow-sm p-4 transition-all hover:shadow-md border-l-4 ${category.borderColor}`}
                    >
                      {editingId === task.id ? (
                        // Edit Mode
                        <div className="space-y-3">
                          <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                          
                          {/* Category Selection for Edit */}
                          <div className="flex gap-2 flex-wrap">
                            {CATEGORIES.map(cat => (
                              <button
                                key={cat.id}
                                onClick={() => setEditCategory(cat.id)}
                                className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                                  editCategory === cat.id
                                    ? `${cat.color} text-white`
                                    : `${cat.lightColor} ${cat.textColor}`
                                }`}
                              >
                                <cat.icon size={12} />
                                {cat.name}
                              </button>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={saveEdit}
                              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleComplete(task.id)}
                            className="w-5 h-5 text-blue-500 rounded cursor-pointer"
                          />
                          
                          <div className={`flex items-center gap-2 px-2 py-1 rounded ${category.lightColor}`}>
                            <Icon className={category.textColor} size={14} />
                            <span className={`text-xs font-medium ${category.textColor}`}>
                              {category.name}
                            </span>
                          </div>

                          <span
                            className={`flex-1 text-base ${
                              task.completed
                                ? 'line-through text-gray-400'
                                : 'text-gray-800'
                            }`}
                          >
                            {task.text}
                          </span>

                          <button
                            onClick={() => startEdit(task)}
                            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}