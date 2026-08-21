# 📁 Project Manager

A comprehensive, full-stack project management application designed for seamless team collaboration, task tracking, and project oversight.

## 🚀 Features

- **Role-Based Access Control**: Admins, Project Managers, and Stakeholders have distinct permission levels.
- **Kanban Board**: Native HTML5 Drag-and-Drop task management for intuitive progress tracking.
- **Real-Time Dashboards**: Track project progress, budget usage, and pending tasks at a glance.
- **Document Management**: Securely upload, view, and delete project-related documents.
- **Secure Authentication**: Robust backend authentication for users.

---

## 🏗️ Architecture

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | React, TypeScript, Vite | High-performance, reactive UI with strict typing and lightning-fast builds. |
| **Backend** | Django, Django REST Framework | Robust Python backend providing a secure and scalable API layer. |
| **Styling** | Custom CSS (Glassmorphism) | Modern, pastel-themed UI with glassmorphic cards and fluid layouts. |
| **Icons** | Lucide React | Lightweight, consistent iconography used throughout the dashboard. |

---

## 🛠️ Project Structure

The repository is divided into two main segments:

### Frontend
- **`src/pages/`**: Contains the main dashboard views (`ProjectList`, `ProjectCreate`, `ProjectEdit`, etc.).
- **`src/components/`**: Reusable UI elements (`KanbanBoard`, `Layout`, etc.).
- **`src/api/`**: Centralized Axios client for backend communication.

### Backend
- **`core/`**: Main Django app containing models, serializers, and views for Tasks, Projects, and Users.
- **`config/`**: Django project settings and root URL configurations.

---

## 💻 Local Setup

### 1. Backend (Django)
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 2. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
