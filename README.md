# EstateIntel - Gemini AI-Powered Luxury Real Estate CRM & Portal

A comprehensive, modern real estate platform and CRM built with **React**, **TypeScript**, **Tailwind CSS**, and **Google Gemini AI**. EstateIntel provides luxury buyers with intelligent property search and tour scheduling while offering real estate brokers and administrators a complete CRM dashboard for managing listings, leads, agent performance, CMS content, and automated notification triggers.

---

## 🌟 Key Features

### 🏛️ Buyer Portal & Search Experience
- **Interactive Property Search**: Natural language search with instant filters for price range, property type, bedrooms/bathrooms, and location.
- **Gemini AI Chat Assistant**: Floating AI chat assistant on the bottom-right corner powered by Gemini AI for instant property recommendations and tour inquiries.
- **Property Details & Floor Plans**: High-resolution image galleries, architectural specs, interactive location preview, and tour request modals.
- **Mortgage & Loan Calculator**: Instant loan qualification analysis powered by AI.

### 💼 Admin & Broker CRM Dashboard
- **9-Tab Admin Management Sidebar**:
  1. **Dashboard**: High-level KPIs, pipeline conversion charts, recent tour requests, and quick action cards.
  2. **Properties**: Complete listing inventory table with search, status filters, and instant listing controls.
  3. **Property Editor**: Multi-step listing creator & editor featuring:
     - **Basic Info**: Title, description, price, area, bedrooms, bathrooms, parking, and property type.
     - **Media & Images**: Drag-and-drop image file uploader, URL gallery manager, cover photo selector, and 3D virtual tour links.
     - **Amenities**: Popular luxury amenity toggle matrix and custom amenity additions.
     - **Location**: Street address, city, state, location tags, coordinates, and map preview.
  4. **Leads**: Client & buyer lead pipeline with CRM status updates and lead creation modals.
  5. **Agents**: Broker directory, deal volume trackers, rating metrics, and agent onboarding.
  6. **Users**: Platform user directory, verification badges, role management, and access controls.
  7. **AI Configuration**: Fine-tune Gemini AI assistant temperature, prompt personas, and automated lead scoring logic.
  8. **CMS Editor**: Customize homepage hero copy, announcement banners, and featured category tags.
  9. **Notification Rules**: Automated trigger engine for price drops, VIP lead assignments, and tour alerts.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React (`lucide-react`)
- **Build Tool**: Vite
- **AI Integration**: Google Gemini API (`@google/genai`)

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` or `.env.local` file in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The application will be running on `http://localhost:3000`.

---

## 📂 Project Structure

```
├── src/
│   ├── components/            # React UI Components
│   │   ├── AIChatbot.tsx      # Floating Bottom-Right Gemini AI Assistant
│   │   ├── AdminDashboard.tsx # Executive CRM Analytics & Pipeline
│   │   ├── AdminPropertiesView.tsx
│   │   ├── AdminPropertyEditor.tsx # 4-Step Listing Editor with Drag & Drop Media
│   │   ├── AdminAgentsView.tsx
│   │   ├── AdminUsersView.tsx
│   │   ├── AdminCMSView.tsx
│   │   ├── AdminNotificationRulesView.tsx
│   │   ├── AdminReportsView.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── ClientsView.tsx    # Lead CRM Pipeline
│   │   └── Header.tsx
│   ├── types.ts               # Global TypeScript Interfaces
│   ├── App.tsx                # Main Application Layout & State Router
│   └── main.tsx
├── package.json
└── README.md
```

---

## 📄 License

This project is licensed under the MIT License.
