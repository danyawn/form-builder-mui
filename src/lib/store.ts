'use client';

import React, { createContext, useContext, useReducer, ReactNode, useCallback } from 'react';
import { FormElement, FormSchema } from './types';
import { v4 as uuidv4 } from 'uuid';
import { FORM_COMPONENTS } from './constants';

interface FormBuilderState {
  elements: FormElement[];
  selectedElement: FormElement | null;
  formTitle: string;
  formDescription: string;
  isDirty: boolean;
  lastModified: string;
}

type FormBuilderAction =
  | { type: 'ADD_ELEMENT'; payload: { type: string; position?: number } }
  | { type: 'UPDATE_ELEMENT'; payload: FormElement }
  | { type: 'DELETE_ELEMENT'; payload: string }
  | { type: 'SELECT_ELEMENT'; payload: FormElement | null }
  | { type: 'REORDER_ELEMENTS'; payload: { elements: FormElement[]; fromIndex: number; toIndex: number } }
  | { type: 'SET_FORM_TITLE'; payload: string }
  | { type: 'SET_FORM_DESCRIPTION'; payload: string }
  | { type: 'LOAD_FORM'; payload: FormSchema }
  | { type: 'RESET_FORM' }
  | { type: 'SET_DIRTY'; payload: boolean };

const initialState: FormBuilderState = {
  elements: [],
  selectedElement: null,
  formTitle: 'New Form',
  formDescription: 'Form description',
  isDirty: false,
  lastModified: new Date().toISOString(),
};

function formBuilderReducer(state: FormBuilderState, action: FormBuilderAction): FormBuilderState {
  const now = new Date().toISOString();
  
  switch (action.type) {
    case 'ADD_ELEMENT': {
      const { type, position } = action.payload;
      
      // Validate element type
      if (!type || typeof type !== 'string') {
        console.error('Invalid element type:', type);
        return state;
      }

      // Find component definition to get default properties
      const componentDef = FORM_COMPONENTS.find(c => c.type === type);
      
      const newElement: FormElement = {
        id: uuidv4(),
        type,
        name: componentDef?.defaultProperties.name || `${type}_${Date.now()}`,
        title: componentDef?.defaultProperties.title || `New ${type}`,
        isRequired: componentDef?.defaultProperties.isRequired || false,
        placeholder: componentDef?.defaultProperties.placeholder || '',
        ...componentDef?.defaultProperties, // Spread all default properties
      };

      const newElements = [...state.elements];
      const insertPosition = position !== undefined ? Math.max(0, Math.min(position, newElements.length)) : newElements.length;
      newElements.splice(insertPosition, 0, newElement);

      return {
        ...state,
        elements: newElements,
        selectedElement: newElement,
        isDirty: true,
        lastModified: now,
      };
    }

    case 'UPDATE_ELEMENT': {
      const { payload: updatedElement } = action;
      
      if (!updatedElement || !updatedElement.id) {
        console.error('Invalid element for update:', updatedElement);
        return state;
      }

      const elementIndex = state.elements.findIndex(el => el.id === updatedElement.id);
      if (elementIndex === -1) {
        console.error('Element not found for update:', updatedElement.id);
        return state;
      }

      const newElements = [...state.elements];
      newElements[elementIndex] = updatedElement;

      return {
        ...state,
        elements: newElements,
        selectedElement: state.selectedElement?.id === updatedElement.id ? updatedElement : state.selectedElement,
        isDirty: true,
        lastModified: now,
      };
    }

    case 'DELETE_ELEMENT': {
      const { payload: elementId } = action;
      
      if (!elementId || typeof elementId !== 'string') {
        console.error('Invalid element ID for deletion:', elementId);
        return state;
      }

      const elementIndex = state.elements.findIndex(el => el.id === elementId);
      if (elementIndex === -1) {
        console.error('Element not found for deletion:', elementId);
        return state;
      }

      const newElements = state.elements.filter(el => el.id !== elementId);
      const newSelectedElement = state.selectedElement?.id === elementId ? null : state.selectedElement;

      return {
        ...state,
        elements: newElements,
        selectedElement: newSelectedElement,
        isDirty: true,
        lastModified: now,
      };
    }

    case 'SELECT_ELEMENT': {
      const { payload: element } = action;
      
      // Validate element if not null
      if (element && (!element.id || !element.type)) {
        console.error('Invalid element for selection:', element);
        return state;
      }

      return {
        ...state,
        selectedElement: element,
        lastModified: now,
      };
    }

    case 'REORDER_ELEMENTS': {
      const { elements, fromIndex, toIndex } = action.payload;
      
      if (!Array.isArray(elements)) {
        console.error('Invalid elements array for reordering:', elements);
        return state;
      }

      if (fromIndex < 0 || fromIndex >= elements.length || toIndex < 0 || toIndex >= elements.length) {
        console.error('Invalid indices for reordering:', { fromIndex, toIndex, length: elements.length });
        return state;
      }

      return {
        ...state,
        elements,
        isDirty: true,
        lastModified: now,
      };
    }

    case 'SET_FORM_TITLE': {
      const { payload: title } = action;
      
      if (typeof title !== 'string') {
        console.error('Invalid title type:', typeof title);
        return state;
      }

      return {
        ...state,
        formTitle: title.trim(),
        isDirty: true,
        lastModified: now,
      };
    }

    case 'SET_FORM_DESCRIPTION': {
      const { payload: description } = action;
      
      if (typeof description !== 'string') {
        console.error('Invalid description type:', typeof description);
        return state;
      }

      return {
        ...state,
        formDescription: description.trim(),
        isDirty: true,
        lastModified: now,
      };
    }

    case 'LOAD_FORM': {
      const { payload: formSchema } = action;
      
      if (!formSchema || !formSchema.json || !formSchema.json.pages) {
        console.error('Invalid form schema for loading:', formSchema);
        return state;
      }

      const elements = formSchema.json.pages[0]?.elements || [];
      
      // Validate elements
      const validElements = elements.filter((element: unknown) => 
        element && 
        typeof element === 'object' && 
        element !== null &&
        'id' in element && 
        'type' in element && 
        'name' in element && 
        'title' in element
      ) as FormElement[];

      return {
        ...state,
        elements: validElements,
        formTitle: formSchema.title || 'New Form',
        formDescription: formSchema.description || 'Form description',
        selectedElement: null,
        isDirty: false,
        lastModified: now,
      };
    }

    case 'RESET_FORM':
      return {
        ...initialState,
        lastModified: now,
      };

    case 'SET_DIRTY':
      return {
        ...state,
        isDirty: action.payload,
        lastModified: now,
      };

    default:
      console.warn('Unknown action type:', (action as { type: string }).type);
      return state;
  }
}

interface FormBuilderContextType {
  state: FormBuilderState;
  addElement: (type: string, position?: number) => void;
  updateElement: (element: FormElement) => void;
  deleteElement: (id: string) => void;
  selectElement: (element: FormElement | null) => void;
  reorderElements: (fromIndex: number, toIndex: number) => void;
  setFormTitle: (title: string) => void;
  setFormDescription: (description: string) => void;
  loadForm: (formSchema: FormSchema) => void;
  resetForm: () => void;
  generateFormSchema: () => FormSchema;
  getElementById: (id: string) => FormElement | undefined;
  getElementIndex: (id: string) => number;
}

const FormBuilderContext = createContext<FormBuilderContextType | undefined>(undefined);

export function FormBuilderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(formBuilderReducer, initialState);

  const addElement = useCallback((type: string, position?: number) => {
    dispatch({ type: 'ADD_ELEMENT', payload: { type, position } });
  }, []);

  const updateElement = useCallback((element: FormElement) => {
    dispatch({ type: 'UPDATE_ELEMENT', payload: element });
  }, []);

  const deleteElement = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ELEMENT', payload: id });
  }, []);

  const selectElement = useCallback((element: FormElement | null) => {
    dispatch({ type: 'SELECT_ELEMENT', payload: element });
  }, []);

  const reorderElements = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex < 0 || fromIndex >= state.elements.length || 
        toIndex < 0 || toIndex >= state.elements.length) {
      console.error('Invalid indices for reordering:', { fromIndex, toIndex, length: state.elements.length });
      return;
    }

    if (fromIndex === toIndex) {
      return; // No reordering needed
    }

    const newElements = [...state.elements];
    const [movedElement] = newElements.splice(fromIndex, 1);
    newElements.splice(toIndex, 0, movedElement);
    dispatch({ type: 'REORDER_ELEMENTS', payload: { elements: newElements, fromIndex, toIndex } });
  }, [state.elements]);

  const setFormTitle = useCallback((title: string) => {
    dispatch({ type: 'SET_FORM_TITLE', payload: title });
  }, []);

  const setFormDescription = useCallback((description: string) => {
    dispatch({ type: 'SET_FORM_DESCRIPTION', payload: description });
  }, []);

  const loadForm = useCallback((formSchema: FormSchema) => {
    dispatch({ type: 'LOAD_FORM', payload: formSchema });
  }, []);

  const resetForm = useCallback(() => {
    dispatch({ type: 'RESET_FORM' });
  }, []);

  const generateFormSchema = useCallback((): FormSchema => {
    return {
      id: uuidv4(),
      title: state.formTitle,
      description: state.formDescription,
      json: {
        title: state.formTitle,
        pages: [
          {
            name: 'page1',
            title: 'Form',
            elements: state.elements,
          },
        ],
      },
      createdAt: new Date().toISOString(),
      updatedAt: state.lastModified,
    };
  }, [state.formTitle, state.formDescription, state.elements, state.lastModified]);

  const getElementById = useCallback((id: string): FormElement | undefined => {
    return state.elements.find(element => element.id === id);
  }, [state.elements]);

  const getElementIndex = useCallback((id: string): number => {
    return state.elements.findIndex(element => element.id === id);
  }, [state.elements]);

  const value: FormBuilderContextType = {
    state,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    reorderElements,
    setFormTitle,
    setFormDescription,
    loadForm,
    resetForm,
    generateFormSchema,
    getElementById,
    getElementIndex,
  };

  return React.createElement(FormBuilderContext.Provider, { value }, children);
}

export function useFormBuilder() {
  const context = useContext(FormBuilderContext);
  if (context === undefined) {
    throw new Error('useFormBuilder must be used within a FormBuilderProvider');
  }
  return context;
}
