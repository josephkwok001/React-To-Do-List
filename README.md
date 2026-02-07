# React To-Do List App

A modern, feature-rich to-do list application built with React. Clean design, smooth animations, and persistent storage make task management effortless.

![To-Do List App](https://img.shields.io/badge/React-18+-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- ✅ **Task Completion** - Check off tasks with interactive checkboxes
- 💾 **Local Storage** - Tasks persist across browser sessions
- ✏️ **Edit Tasks** - Double-click or use the edit button to modify tasks
- 🔍 **Smart Filters** - View all, active, or completed tasks
- 📊 **Live Statistics** - Track active and completed task counts
- ⌨️ **Keyboard Shortcuts** - Press Enter to add tasks, Escape to cancel edits
- 🎯 **Task Reordering** - Move tasks up and down with arrow buttons
- 🗑️ **Bulk Delete** - Clear all completed tasks at once
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🎨 **Modern UI** - Beautiful gradient background with smooth animations

## 🚀 Demo

[Live Demo](#) <!-- Add your deployment link here -->

## 🛠️ Technologies Used

- **React** - Component-based UI library
- **CSS3** - Modern styling with gradients and animations
- **LocalStorage API** - Client-side data persistence
- **Vite** - Fast build tool and development server

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/react-todo-list.git
cd react-todo-list
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 💻 Usage

- **Add a task**: Type in the input field and click "Add Task" or press Enter
- **Complete a task**: Click the checkbox next to any task
- **Edit a task**: Double-click the task text or click the edit (✏️) button
- **Delete a task**: Click the delete (🗑️) button
- **Reorder tasks**: Use the up (👆) and down (👇) buttons
- **Filter tasks**: Click "All", "Active", or "Completed" to filter your view
- **Clear completed**: Click "Clear Completed" to remove all finished tasks

## 📁 Project Structure

```
react-todo-list/
├── src/
│   ├── App.jsx           # Main app component
│   ├── ToDoList.jsx      # To-do list component with all functionality
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles and animations
├── public/
├── package.json
└── README.md
```

## 🎨 Features in Detail

### Task Management
- Add new tasks with validation (no empty tasks)
- Edit existing tasks inline
- Mark tasks as complete/incomplete
- Delete individual tasks
- Reorder tasks with move buttons

### Data Persistence
Tasks are automatically saved to browser's localStorage, so your to-do list persists even after closing the browser.

### Filtering System
- **All**: View all tasks
- **Active**: View only incomplete tasks
- **Completed**: View only completed tasks

### Responsive Design
The app adapts to different screen sizes:
- Desktop: Full layout with all features
- Tablet: Optimized spacing and button sizes
- Mobile: Stacked layout for better touch interaction

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and modern web technologies
- Inspired by the need for a simple, elegant task management solution
- Icons from emoji set

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - your.email@example.com

Project Link: [https://github.com/yourusername/react-todo-list](https://github.com/yourusername/react-todo-list)

---

⭐ Star this repo if you find it helpful!
