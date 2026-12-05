# Dynamic Personal Portfolio with Supabase & No-Code Admin Mode

A modern, 100% responsive personal portfolio built with clean, readable **HTML5 (`index.html`)**, **CSS3 (`style.css`)**, and **JavaScript (`app.js`)**, connected directly to **Supabase** (`portfolio_data` table & `portfolio-images` Storage bucket).

## Two Ways to Open & Run

1. **Directly in Browser (No Server Needed)**:
   - Double-click `index.html` in `C:\Users\avira\OneDrive\Desktop\PORTFOLIO` to open it straight in Chrome/Edge.
2. **Via Local Server (`npm start`)**:
   ```powershell
   npm start
   ```
   Opens on `http://localhost:3000` (or the next free port printed in terminal).

## One-Time Supabase SQL Setup

1. Open your Supabase Dashboard SQL Editor (`https://supabase.com/dashboard/project/pwyypwzmhlpqhmvjwzvo/sql/new`).
2. Run [`supabase/schema.sql`](supabase/schema.sql) to create:
   - `public.portfolio_data` (`id integer primary key`, `content jsonb`)
   - `public.portfolio_messages` (for Contact Form submissions)
   - `portfolio-images` public storage bucket + upload/read policies.

## Admin / Edit Mode

- Click **Edit** in the top navbar / footer (or press `Ctrl+Shift+E`).
- Default PIN/password: `admin123` (changeable anytime inside **Admin Panel → Backup & PIN**).
- Edit Name, Role, Bio, Profile Photo (uploaded to `portfolio-images`), Resume, Services, Skills, Projects (Problem-Solution, Tech Stack, Live & GitHub links, Thumbnail), Experience/Education, Achievements, Testimonials, and Contact Details directly on the website.
- **Export Data (JSON)** and **Import Data (JSON)** buttons included for instant backup & restore.
