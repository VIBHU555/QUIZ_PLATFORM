# 🧠 QuizVerse — Multi-Subject MCQ Quiz Platform

> **Note:** "QuizVerse" is a placeholder name. Replace it with your project's real name.

A web-based quiz platform built by two Computer Science students. Users sign up, log in, pick a subject, choose a difficulty level, answer multiple-choice questions, and see how they rank on a global leaderboard.

---

## ✨ Features

- **Sign up & log in** – create an account and sign in to track your progress
- **5 subjects** – quizzes across five Computer Science subjects
- **3 difficulty levels** – Easy, Medium, and Hard for every subject
- **MCQ format** – multiple-choice questions with instant scoring
- **Leaderboard** – ranks users by score so you can compete with others
- **Responsive design** – works on desktop, tablet, and mobile

## 📚 Subjects

| # | Subject |
|---|---------|
| 1 | Data Structures & Algorithms |
| 2 | Database Management Systems (DBMS) |
| 3 | Operating Systems |
| 4 | Computer Networks |
| 5 | Object-Oriented Programming |

*(Edit this table to match your actual five subjects.)*

## 🎯 Difficulty Levels

| Level | Description |
|-------|-------------|
| 🟢 Easy | Fundamental concepts and definitions |
| 🟡 Medium | Applied understanding and short problem-solving |
| 🔴 Hard | Advanced concepts and tricky scenarios |

Each subject has its own question set for every level, giving **15 quizzes** in total (5 subjects × 3 levels).

## 🛠️ Tech Stack

*(Update this to match what you actually used.)*

| Layer | Technology |
|-------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | *e.g., Node.js / Python Flask / PHP* |
| Database | *e.g., MySQL / MongoDB / localStorage* |

## 📁 Project Structure

*(Adjust to your real folder layout.)*

```
quiz-platform/
├── index.html          # Landing page
├── login.html          # Login page
├── signup.html         # Signup page
├── subjects.html       # Subject and level selection
├── quiz.html           # Quiz interface
├── leaderboard.html    # Leaderboard
├── css/
│   └── style.css
├── js/
│   ├── auth.js         # Login / signup logic
│   ├── quiz.js         # Question loading, scoring
│   └── leaderboard.js  # Ranking logic
├── data/
│   └── questions.json  # Questions by subject and level
└── README.md
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. **Run the project**
   - For a frontend-only version, open `index.html` in your browser.
   - If you have a backend, install dependencies and start the server:
     ```bash
     # example for Node.js
     npm install
     npm start
     ```
3. Open `http://localhost:<port>` in your browser.

## 🎮 How It Works

1. **Create an account** on the signup page, then log in.
2. **Choose a subject** from the five available.
3. **Pick a level**: Easy, Medium, or Hard.
4. **Answer the MCQs** and submit your quiz.
5. **View your score**, then check where you stand on the **leaderboard**.

## 🏆 Leaderboard

The leaderboard ranks players by their quiz scores. *(Describe your exact rule here, for example: ranked by total score across all quizzes, or by best score per subject and level.)*

## 👥 Team

| Name | Role |
|------|------|
| **Student 1** | *e.g., Frontend, UI design* |
| **Student 2** | *e.g., Backend, database, quiz logic* |

## 🗺️ Future Improvements

- [ ] Timer for each quiz
- [ ] More subjects and questions
- [ ] Profile page with quiz history
- [ ] Password reset
- [ ] Admin panel to add or edit questions

## 📄 License

This project is for educational purposes. Add a license of your choice (e.g., [MIT](https://choosealicense.com/licenses/mit/)) before sharing publicly.

---

Built with ❤️ by two CS students.
