export interface FormElement {
  id: string;
  type: string;
  name: string;
  title: string;
  isRequired?: boolean;
  placeholder?: string;
  rows?: number;
  choices?: string[];
  min?: number;
  max?: number;
  step?: number;
  templateElements?: FormElement[];
}

export interface FormPage {
  name: string;
  title: string;
  elements: FormElement[];
}

export interface FormSchema {
  id: string;
  title: string;
  description: string;
  json: {
    title: string;
    pages: FormPage[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface FormResponse {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  createdAt: string;
}

export interface ComponentDefinition {
  type: string;
  label: string;
  icon: string;
  defaultProperties: Partial<FormElement>;
}
