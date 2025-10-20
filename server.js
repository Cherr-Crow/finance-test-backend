const express = require('express');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

let tasks = [
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },
    { id: uuidv4(), title: 'Сделать резервную копию', description: 'Важных файлов на внешний диск', completed: false },
    { id: uuidv4(), title: 'Заказать пиццу', description: 'На ужин с друзьями', completed: false },
    { id: uuidv4(), title: 'Посмотреть новый сериал', description: 'Вышла новая серия "Ведьмака"', completed: true },
    { id: uuidv4(), title: 'Почистить компьютер', description: 'Удалить ненужные файлы и программы', completed: false },
    { id: uuidv4(), title: 'Зарядить телефон', description: 'Батарея на исходе', completed: false },

];

app.get('/tasks', (req, res) => {
    const page = parseInt(req.query._page) || 1;
    const limit = parseInt(req.query._limit) || 10;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedTasks = tasks.slice(startIndex, endIndex);

    res.status(200).json(paginatedTasks);
});

app.get('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const task = tasks.find(t => t.id === id);

    if (task) {
        res.status(200).json(task);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

// POST a new task
app.post('/tasks', (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    const newId = uuidv4();
    const newTask = {
        id: newId,
        title,
        description: description || '',
        completed: false,
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT (update) an existing task
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex !== -1) {
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title: title !== undefined ? title : tasks[taskIndex].title,
            description: description !== undefined ? description : tasks[taskIndex].description,
            completed: completed !== undefined ? completed : tasks[taskIndex].completed,
        };
        res.status(200).json(tasks[taskIndex]);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

// DELETE a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== id);

    if (tasks.length < initialLength) {
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});