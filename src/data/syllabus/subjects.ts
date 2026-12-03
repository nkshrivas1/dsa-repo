import { SubjectDefinition, SubjectId } from '../../types/syllabus';

export const SUBJECTS: SubjectDefinition[] = [
  {
    id: 'dsa',
    code: 'DSA',
    title: 'DSA Using C++',
    shortTitle: 'DSA Using C++',
    sectionKind: 'unit',
    sectionPlural: 'Units',
    sectionCount: 6,
    routePrefix: '/learn/dsa',
    defaultTopicId: 'singly-linked-list-insertion',
    tagline: 'Linear Structures, Trees, Heaps, Hashing & Graph Algorithms',
    description:
      'Complete 6-unit B.Tech & BCA Data Structures and Algorithms curriculum covering Asymptotics, Arrays, Linked Lists, Stacks, Queues, Trees, Heaps, Hashing, and Graphs.',
    accentColor: '#2563eb',
    badgeClass:
      'text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-300 dark:bg-blue-500/15 dark:border-blue-500/30',
    unitIds: ['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'unit-6'],
  },
  {
    id: 'oops',
    code: 'OOPS C++',
    title: 'OOPS Using C++',
    shortTitle: 'OOPS Using C++',
    sectionKind: 'module',
    sectionPlural: 'Modules',
    sectionCount: 9,
    routePrefix: '/learn/oops',
    defaultTopicId: 'oop-intro-concepts',
    tagline: 'Classes, Pointers, File Streams, Constructors, Inheritance, Polymorphism & STL',
    description:
      'Complete 9-module Object-Oriented Programming in C++ syllabus covering OOP foundations, functions, pointer memory models, file streams, constructors/destructors, operator overloading, inheritance, vtables, templates, and STL.',
    accentColor: '#059669',
    badgeClass:
      'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-500/15 dark:border-emerald-500/30',
    unitIds: [
      'oops-module-1',
      'oops-module-2',
      'oops-module-3',
      'oops-module-4',
      'oops-module-5',
      'oops-module-6',
      'oops-module-7',
      'oops-module-8',
      'oops-module-9',
    ],
  },
];

export const SUBJECTS_BY_ID: Record<SubjectId, SubjectDefinition> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
) as Record<SubjectId, SubjectDefinition>;
