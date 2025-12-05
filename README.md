# Disney+ Streaming Platform Clone

A full-featured Disney+-style streaming platform built with Laravel 12, TailwindCSS, and Alpine.js.

## Tech Stack

- **Backend:** Laravel 12
- **Authentication:** Laravel Breeze (Blade stack)
- **Frontend:** TailwindCSS v3 + Alpine.js
- **Database:** MySQL
- **No:** Livewire, React, or Inertia

## Features

### Public
- Landing page with hero banner and featured content sliders
- Responsive navigation with search
- Category browsing

### User Dashboard
- Continue Watching with progress tracking
- Personal Watchlist
- Horizontal content sliders with hover effects
- Movie and Series detail pages

### Video Player
- Custom HTML5 video player with Tailwind UI
- Watch progress persistence
- Auto-play next episode for series
- Keyboard shortcuts

### Admin Panel
- Movie management (CRUD)
- Series and Episode management
- Category management
- User management

## Requirements

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8.0+

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/disney-plus.git
cd disney-plus

# Install PHP dependencies
composer install

# Install Node dependencies
npm install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env, then run migrations
php artisan migrate --seed

# Build assets
npm run build

# Start the development server
php artisan serve
```

## Development

```bash
# Run development server with hot reload
npm run dev

# In another terminal
php artisan serve
```

## Project Structure

```
app/
├── Models/           # Eloquent models
├── Http/
│   ├── Controllers/  # Route controllers
│   └── Middleware/   # Custom middleware
resources/
├── views/
│   ├── components/   # Blade components
│   ├── layouts/      # Page layouts
│   └── pages/        # Page views
├── css/              # Tailwind styles
└── js/               # Alpine.js scripts
database/
├── migrations/       # Database migrations
└── seeders/          # Data seeders
```

## Roadmap

See [docs/to-do.md](docs/to-do.md) for the complete project roadmap.

## License

This project is for educational purposes only. Disney+ is a trademark of The Walt Disney Company.
