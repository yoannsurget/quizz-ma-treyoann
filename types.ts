// FIX: Import React to resolve the 'React' namespace for ComponentType.
import React from 'react';

export interface Question {
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export enum GameState {
  Home = 'HOME',
  Loading = 'LOADING',
  Quiz = 'QUIZ',
  Results = 'RESULTS',
}

export interface Subcategory {
  id: string;
  name: string;
}

export interface Theme {
  id: string;
  name: string;
  subcategories?: Subcategory[];
}

export interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  themes?: Theme[];
}