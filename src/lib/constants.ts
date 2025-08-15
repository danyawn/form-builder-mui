import { ComponentDefinition } from "./types";

export const FORM_COMPONENTS: ComponentDefinition[] = [
  {
    type: "text",
    label: "Text Input",
    icon: "📝",
    defaultProperties: {
      type: "text",
      title: "Text Input",
      name: "full_name",
      placeholder: "Enter text...",
    },
  },
  {
    type: "golongan_darah",
    label: "Golongan Darah",
    icon: "📝",
    defaultProperties: {
      type: "text",
      title: "Golongan Darah",
      name: "golongan_darah",
      placeholder: "Masukkan golongan darah...",
    },
  },
  {
    type: "textarea",
    label: "Text Area",
    icon: "📄",
    defaultProperties: {
      type: "textarea",
      title: "Text Area",
      name: "description",
      rows: 4,
      placeholder: "Enter text...",
    },
  },
  // {
  //   type: "comment",
  //   label: "Comment",
  //   icon: "💬",
  //   defaultProperties: {
  //     type: "comment",
  //     title: "Comment",
  //     name: "comment",
  //   },
  // },
  {
    type: "number",
    label: "Number",
    icon: "🔢",
    defaultProperties: {
      type: "number",
      title: "Number",
      name: "age",
      min: 0,
      max: 100,
    },
  },
  {
    type: "email",
    label: "Email",
    icon: "📧",
    defaultProperties: {
      type: "email",
      title: "Email",
      name: "email",
      placeholder: "Enter email...",
    },
  },
  {
    type: "password",
    label: "Password",
    icon: "🔒",
    defaultProperties: {
      type: "password",
      title: "Password",
      name: "password",
      placeholder: "Enter password...",
    },
  },
  {
    type: "url",
    label: "URL",
    icon: "🔗",
    defaultProperties: {
      type: "url",
      title: "URL",
      name: "website",
      placeholder: "Enter URL...",
    },
  },
  {
    type: "tel",
    label: "Phone",
    icon: "📞",
    defaultProperties: {
      type: "tel",
      title: "Phone",
      name: "phone",
      placeholder: "Enter phone number...",
    },
  },
  {
    type: "date",
    label: "Date",
    icon: "📅",
    defaultProperties: {
      type: "date",
      title: "Date",
      name: "birth_date",
    },
  },
  {
    type: "time",
    label: "Time",
    icon: "⏰",
    defaultProperties: {
      type: "time",
      title: "Time",
      name: "appointment_time",
    },
  },
  {
    type: "datetime-local",
    label: "Date & Time",
    icon: "📅⏰",
    defaultProperties: {
      type: "datetime-local",
      title: "Date & Time",
      name: "meeting_datetime",
    },
  },
  {
    type: "radiogroup",
    label: "Radio Group",
    icon: "🔘",
    defaultProperties: {
      type: "radiogroup",
      title: "Radio Group",
      name: "gender",
      choices: ["Male", "Female", "Other"],
    },
  },
  {
    type: "checkbox",
    label: "Checkbox",
    icon: "☑️",
    defaultProperties: {
      type: "checkbox",
      title: "Checkbox",
      name: "newsletter_subscription",
    },
  },
  {
    type: "dropdown",
    label: "Dropdown",
    icon: "📋",
    defaultProperties: {
      type: "dropdown",
      title: "Dropdown",
      name: "country",
      choices: ["Indonesia", "Malaysia", "Singapore", "Thailand"],
    },
  },
  {
    type: "rating",
    label: "Rating",
    icon: "⭐",
    defaultProperties: {
      type: "rating",
      title: "Rating",
      name: "satisfaction_rating",
      min: 1,
      max: 5,
    },
  },
  {
    type: "boolean",
    label: "Yes/No",
    icon: "✅",
    defaultProperties: {
      type: "boolean",
      title: "Yes/No",
      name: "terms_accepted",
    },
  },
  {
    type: "slider",
    label: "Slider",
    icon: "🎚️",
    defaultProperties: {
      type: "slider",
      title: "Slider",
      name: "experience_level",
      min: 0,
      max: 100,
      step: 1,
    },
  },
  {
    type: "signature",
    label: "Signature",
    icon: "✍️",
    defaultProperties: {
      type: "signature",
      title: "Signature",
      name: "digital_signature",
    },
  },
  {
    type: "file",
    label: "File Upload",
    icon: "📁",
    defaultProperties: {
      type: "file",
      title: "File Upload",
      name: "profile_picture",
    },
  },
  // {
  //   type: "paneldynamic",
  //   label: "Dynamic Panel",
  //   icon: "➕",
  //   defaultProperties: {
  //     type: "paneldynamic",
  //     title: "Dynamic Panel",
  //     name: "dynamic_panel",
  //     templateElements: []
  //   }
  // }
];
