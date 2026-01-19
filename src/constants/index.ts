import { Subject } from "../types";
export const DEPARTEMENTS = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
];
export const DEPARTMENT_OPTIONS = DEPARTEMENTS.map((dept) => ({
  label: dept,
  value: dept,
}));
export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    name: "Introduction to Computer Science",
    code: "CS101",
    department: "Computer Science",
    description: "Fundamental concepts of programming and computer systems.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Linear Algebra",
    code: "MATH201",
    department: "Mathematics",
    description: "Study of vectors, matrices, and linear transformations.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Quantum Physics",
    code: "PHYS301",
    department: "Physics",
    description: "Introduction to quantum mechanics and atomic structure.",
    createdAt: new Date().toISOString(),
  },
];
