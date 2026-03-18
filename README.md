# FaceAI Hub (React + Vite)

> A modern, browser-only **face detection & recognition platform** with **emotion**, **age**, and **gender estimation**, built with **React**, **Vite**, and **face-api.js**.

![FaceAI Hub Screenshot](public/images/bablu.jpg)

---

## 🚀 What This Project Does

FaceAI Hub turns any camera-equipped device into an intelligent face analysis platform, directly in the browser (no server-side model hosting needed). It includes:

- ✅ **Real-time face detection** (bounding boxes, landmarks)
- ✅ **Face recognition & authentication** (compare against saved profiles)
- ✅ **Emotion detection** (happy, sad, angry, surprised, etc.)
- ✅ **Age & gender estimation** (live predictions)
- ✅ **Attendance & access control flows** (student/visitor check-in)
- ✅ **Mobile-first responsive UI** with **dark mode** support

---

## 🌟 Core Features

### 🔎 Face Detection & Tracking

- Fast, accurate detection using **SSD MobileNetV1** and **Tiny Face Detector**
- Face landmark overlay (eyes, nose, mouth, jawline)
- Dynamic tracking for moving subjects

### 🧠 Face Recognition & Authentication

- Compare faces against registered profiles
- Save user templates for later matching
- Fail-safe flow for unrecognized faces

### 😊 Emotion, Age & Gender Insight

- Parallel model inference for:
  - Emotion classification (happy / sad / neutral / angry / surprised / disgusted / fearful)
  - Approximate age estimation
  - Male/female gender prediction

### 🧾 Attendance & Access Workflow

- Check-in/check-out tracking
- Real-time status indicators (success, warning, error)
- Easily extendable to backend logging or CSV export

### 🎨 UI / UX Enhancements

- Mobile-friendly layout + responsive camera controls
- Dark mode toggle (system preference aware)
- Live toast notifications and user feedback

---

## 📸 Screenshots

| Live Detection                                | Emotion + Age/Gender                             | Attendance & Auth                     |
| --------------------------------------------- | ------------------------------------------------ | ------------------------------------- |
| ![Live Detection](public/banner/image-3.avif) | ![Emotion + Age/Gender](public/images/bablu.jpg) | ![Dashboard](public/images/bablu.jpg) |

> Replace the placeholder images above with your own screenshots by updating the paths under `public/`.

---

## 🛠️ Tech Stack

- **React** (component-based UI)
- **Vite** (fast build + HMR)
- **face-api.js** (browser ML inference powered by TensorFlow.js)
- **CSS Modules / Tailwind (optional)**
- **ESLint + Prettier** (code quality)

---

## 📦 Getting Started

```bash
# Install
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🧩 Project Structure

- `src/` – React components, pages, context, and UI logic
- `public/models/` – pretrained face-api.js model weights
- `public/images/` – screenshots and project assets
- `src/page/` – app pages (Home, Dashboard, Attendance, etc.)

---

## ✅ Extending the Project

Want to add backend persistence or a database?

- Add an API route (Node/Express, Firebase, Supabase, etc.)
- Store attendance sessions and face embeddings
- Add user management and role-based access control

---

## 📝 License

This project is provided as-is for educational and demo purposes.

---

## 🚀 Next Improvements (Ideas)

- Export attendance log to CSV/PDF
- Add multi-face recognition in the same frame
- Integrate OAuth login + permissions
- Add cloud-based embedding storage for large user sets
