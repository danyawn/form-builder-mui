# Form Builder - Modern Form Creation Tool

A modern, drag-and-drop form builder application built with Next.js 15, Material-UI, and TypeScript. Create dynamic forms visually and generate JSON schemas for form rendering and data collection.

## Features

### 🎨 Visual Form Builder
- **Drag & Drop Interface**: Intuitive component palette with 20+ form elements
- **Real-time Preview**: See your form as you build it
- **Property Panel**: Edit element properties with a dynamic interface
- **Responsive Design**: Works seamlessly on desktop and tablet devices

### 📝 Form Components
- **Text Inputs**: Text, Email, Password, URL, Phone
- **Multi-line**: Textarea with customizable rows
- **Numbers**: Number input with min/max/step controls
- **Dates & Times**: Date, Time, and DateTime pickers
- **Choices**: Radio groups and dropdowns with custom options
- **Special**: Rating, Slider, Checkbox, Boolean, File upload
- **Layout**: Comments and dynamic panels

### 🔧 Advanced Features
- **Element Reordering**: Drag to reorder elements within the canvas
- **Property Editing**: Dynamic property panel based on element type
- **Form Validation**: Required field validation
- **JSON Schema Generation**: Export forms as structured JSON
- **Form Responses**: Collect and view form submissions

### 📊 Data Management
- **Local Storage**: Forms and responses stored locally
- **JSON Export**: Standardized form schema format
- **Response Tracking**: View and analyze form submissions
- **Form Management**: Create, edit, delete, and duplicate forms

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **UI Library**: Material-UI (MUI) v7
- **Language**: TypeScript
- **Drag & Drop**: @dnd-kit
- **Styling**: MUI's sx prop system
- **State Management**: React Context API

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd form-builder-mui
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating a New Form

1. Navigate to `/forms/new` or click "Create New Form"
2. Drag components from the left panel to the canvas
3. Click on elements to edit their properties in the right panel
4. Use the "Preview" button to see how your form looks
5. Click "Save Form" to store your form

### Filling Out Forms

1. Go to the forms list at `/forms`
2. Click the "Fill Form" button on any form
3. Complete the form fields
4. Submit to save your response

### Viewing Results

1. Navigate to `/forms/[id]/results`
2. View all responses in a table format
3. Export data as needed

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── forms/             # Form-related pages
│   │   ├── new/           # Form builder
│   │   ├── [id]/          # Dynamic form pages
│   │   └── preview/       # Form preview
│   └── api/               # API routes
├── components/            # React components
│   ├── ComponentPalette.tsx    # Left panel with draggable components
│   ├── FormCanvas.tsx          # Middle canvas area
│   ├── PropertyPanel.tsx       # Right property editor
│   ├── FormBuilderLayout.tsx   # Main layout wrapper
│   └── FormRenderer.tsx        # Form rendering component
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript interfaces
│   ├── constants.ts       # Form component definitions
│   └── store.ts           # React Context store
└── constant/              # Theme configuration
    └── theme.ts           # MUI theme setup
```

## Form Schema Format

The application generates JSON schemas in the following format:

```json
{
  "id": "unique-form-id",
  "title": "Form Title",
  "description": "Form Description",
  "json": {
    "title": "Form Title",
    "pages": [
      {
        "name": "page1",
        "title": "Form",
        "elements": [
          {
            "id": "element-id",
            "type": "text",
            "name": "field_name",
            "title": "Field Label",
            "isRequired": false,
            "placeholder": "Enter text..."
          }
        ]
      }
    ]
  },
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## Response Format

Form submissions are stored in this format:

```json
{
  "id": "response-id",
  "formId": "form-id",
  "data": {
    "field_name": "user input value"
  },
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Available Form Elements

| Type | Label | Icon | Description |
|------|-------|------|-------------|
| text | Text Input | 📝 | Single line text input |
| textarea | Text Area | 📄 | Multi-line text input |
| comment | Comment | 💬 | Display text only |
| number | Number | 🔢 | Numeric input with validation |
| email | Email | 📧 | Email input with validation |
| password | Password | 🔒 | Password input |
| url | URL | 🔗 | URL input with validation |
| tel | Phone | 📞 | Telephone number input |
| date | Date | 📅 | Date picker |
| time | Time | ⏰ | Time picker |
| datetime-local | Date & Time | 📅⏰ | Date and time picker |
| radiogroup | Radio Group | 🔘 | Multiple choice radio buttons |
| checkbox | Checkbox | ☑️ | Single checkbox |
| dropdown | Dropdown | 📋 | Select dropdown |
| rating | Rating | ⭐ | Star rating component |
| boolean | Yes/No | ✅ | Boolean toggle |
| slider | Slider | 🎚️ | Range slider |
| signature | Signature | ✍️ | Signature pad |
| file | File Upload | 📁 | File upload input |
| paneldynamic | Dynamic Panel | ➕ | Repeating panel |

## Development

### Code Style
- Follows TypeScript strict mode
- Uses functional components with hooks
- Implements SOLID principles
- Clean, readable code with meaningful comments

### State Management
- React Context API for global state
- Local state for component-specific data
- Immutable state updates
- Type-safe actions and reducers

### Performance
- Lazy loading for non-critical components
- Memoization where appropriate
- Efficient drag and drop with @dnd-kit
- Optimized re-renders

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [Next.js](https://nextjs.org/) for the React framework
- [Material-UI](https://mui.com/) for the component library
- [@dnd-kit](https://dndkit.com/) for drag and drop functionality
- [TypeScript](https://www.typescriptlang.org/) for type safety
