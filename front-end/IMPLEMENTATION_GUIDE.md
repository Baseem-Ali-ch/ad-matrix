# AdMatrix Implementation Guide

## Project Setup

### 1. Prerequisites
- Node.js (v18+)
- Angular CLI (`npm install -g @angular/cli`)
- MongoDB (local or Atlas)

### 2. Installation
```bash
npm install
```

### 3. Running the Application
```bash
ng serve
```
Navigate to `http://localhost:4200/`.

## Architecture

### Frontend (Angular)
- **Standalone Components**: utilized for better modularity and tree-shaking.
- **CSS Variables**: stored in `src/styles.css` for theming.
- **Glassmorphism**: implemented via `backdrop-filter` and semi-transparent backgrounds.

#### Key Components
1. **HeaderComponent** (`src/app/components/header`):
   - Contains navigation and branding.
   - Sticky positioning with blur effect.

2. **AdGridComponent** (`src/app/components/ad-grid`):
   - Renders the interactive grid of ads.
   - Uses CSS Grid `minmax()` for responsiveness.
   - Handles hover and click states.

3. **AdModalComponent** (`src/app/components/ad-modal`):
   - Handles both Ad Submission (Form) and Ad Viewing (Details).
   - Validates inputs (image size, email format).
   - Animates entry/exit.

### Backend (Node/Express) - *To Be Implemented*
The backend will handle:
- **API Endpoints**:
  - `GET /api/ads`: Fetch all active ads.
  - `POST /api/ads`: Submit new ad (with image upload).
  - `POST /api/payment/create-intent`: Stripe payment intent.

- **Database (MongoDB)**:
  - `Ad` Schema:
    - `brandName`: String
    - `description`: String
    - `imageUrl`: String
    - `contactEmail`: String
    - `status`: Enum ['Draft', 'Pending', 'Active', 'Rejected']
    - `expiresAt`: Date
    - `gridPosition`: Number (optional)

### Security Considerations
- **Image Upload**: Limit file size (2MB) and types (jpg, png, webp).
- **Content Moderation**: Integrate Google Vision API to scan images before approving.
- **Rate Limiting**: Use `express-rate-limit` to prevent spam submissions.

## Customization
- **Colors**: Edit `src/styles.css` `:root` variables.
- **Grid Size**: Adjust `minmax(120px, 1fr)` in `AdGridComponent`.

## Next Steps
1. implement Backend API.
2. Integrate Stripe for payments.
3. Add Authentication for user dashboard.
