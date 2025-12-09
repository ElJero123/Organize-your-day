# 🌟 Organize Your Day  
### Stay productive. Stay consistent. Level up your life.

<p align="center">
  <img src="https://img.shields.io/badge/Status-In%20Development-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Powered%20By-Supabase-3ECF8E?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-316192?style=for-the-badge" />
</p>

Organize Your Day is a productivity app designed to help you keep track of your day through tasks, goals, streaks, XP, and levels.  
The more consistent you are, the more you grow — both in your to-do list and in your in-app progress.

---

## 🚀 Features

### 🔥 Streak System
Build daily discipline.  
If you create and complete at least one task every day, your streak increases.  
Miss a day? Your streak resets — so stay sharp!

---

### ⭐ XP & Level System
Earn XP every time you complete a task.  
Level up as you accumulate XP and visualize your progress over time.

---

### 📋 Task Management
- Create, edit, and delete tasks  
- Organize tasks by day  
- Track completion history

---

### 🔐 Secure Authentication
Powered by **Supabase Auth**, ensuring:
- Secure email/password login  
- Protected routes  
- Session persistence  

---

## 🗄️ Data Storage

All user data is stored in a **PostgreSQL database**, including:
- Tasks  
- XP & Level  
- Daily streak  
- Timestamps and completion logs  

Supabase handles:
- Database  
- Authentication  
- API layer  

---

## 📸 Screenshots 
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)

---

## 🛠️ Tech Stack

| Category | Technology |
|---------|------------|
| Frontend | React / Astro |
| Backend | Supabase (Auth + Database) |
| Database | PostgreSQL |
| Styling | TailwindCSS / CSS Modules |
| Hosting | Vercel / Supabase Hosting |

---

### ⚙️ Environment Variables
Create a .env file with:

#### to use in frontend
SUPABASE_ANON_KEY=your-anon-key (to use in frontend)
SUPABASE_URL=your-url-project (to use in frontend)
XP_PER_LEVEL=100

#### why we need backend keys?
Because to delete account function must be in backend with role key

SUPABASE_ROLE_KEY_SERVER=your-role-key
SUPABASE_URL_SERVER=your-project-url

---

### ❓ FAQ
#### How does authentication work?

Authentication is powered by Supabase Auth, handling sign-ups, logins, sessions, and password resets securely.

Where is user data stored?

All user information — tasks, XP, streaks, levels — is stored in Supabase PostgreSQL.

### 🤝 Contributing

Contributions are welcome!
Feel free to open issues, propose improvements, or submit pull requests.

---

## 📦 Installation

```sh
# Clone the repository
git clone https://github.com/your-username/organize-your-day.git

# Enter the project
cd organize-your-day

# Install dependencies
npm install

# Start development
npm run dev