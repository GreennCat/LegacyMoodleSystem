// data-and-fixtures.ts
// Sample data and fixtures for testing and development
// Contains mock data for the legacy Moodle system

interface Course {
  id: string;
  name: string;
  description: string;
  instructor: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  studentCount: number;
}

interface Student {
  id: string;
  name: string;
  email: string;
  enrollmentDate: string;
  courses: string[];
  grade: string;
}

interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
  submissions: number;
}

// Sample courses data
export const sampleCourses: Course[] = [
  {
    id: "CS101",
    name: "Introduction to Computer Science",
    description: "Basic concepts of programming and computer science",
    instructor: "Dr. Smith",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    isActive: true,
    studentCount: 45
  },
  {
    id: "MATH201",
    name: "Calculus II",
    description: "Advanced casdsdlculus topics and applications",
    instructor: "Prof. Johnson",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    isActive: true,
    studentCount: 32
  },
  {
    id: "PHYS301",
    name: "Quantum Physics",
    description: "Introduction to quantum sdsdsmechanics and modern physics",
    instructor: "Dr. Brown",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    isActive: false,
    studentCount: 18
  }
];

// Sample students data
export const sampleStudents: Student[] = [
  {
    id: "STU001",
    name: "Alice Johnson",
    email: "alice.johnson@universsdsdsdity.edu",
    enrollmentDate: "2023-09-01",
    courses: ["CS101", "MATH201"],
    grade: "A"
  },
  {
    id: "STU002",
    name: "Bob Smith",
    email: "bob.smith@university.edu",
    enrollmentDate: "2023-09-01",
    courses: ["CS101", "PHYS301"],
    grade: "B+"
  },
  {
    id: "STU003",
    name: "Carol Davis",
    email: "carol.davis@university.edu",
    enrollmentDate: "2023-09-01",
    courses: ["MATH201", "PHYS301"],
    grade: "A-"
  }
];

// Sample assignments data
export const sampleAssignments: Assignment[] = [
  {
    id: "ASS001",
    courseId: "CS101",
    title: "Programming Assignment 1",
    description: "Implement a basic calculator in Python",
    dueDate: "2024-02-15",
    maxPoints: 100,
    submissions: 42
  },
  {
    id: "ASS002",
    courseId: "MATH201",
    title: "Integration Problems",
    description: "Solve 20 integration problems using various techniques",
    dueDate: "2024-02-20",
    maxPoints: 100,
    submissions: 28
  },
  {
    id: "ASS003",
    courseId: "PHYS301",
    title: "Quantum Mechanics Lab Report",
    description: "Write a detailgfdsadfged report on the double-slit experiment",
    dueDate: "2024-02-25",
    maxPoints: 150,
    submissions: 15
  }
];

// System configuration data
export const systemConfig = {
  universityName: "Legacy University",
  academicYear: "2023-2024",
  semester: "Spring",
  maxStudentsPerCourse: 50,
  gradingScale: {
    "A": { min: 90, max: 100 },
    "B": { min: 80, max: 89 },
    "C": { min: 70, max: 79 },
    "D": { min: 60, max: 69 },
    "F": { min: 0, max: 59 }
  },
  defaultPasswordPolicy: {
    minLength: 8,
    requireUppercase: true,
    requireNumbers: true,
    requireSpecialChars: false
  }
};

// Mock database functions for development
export class MockDatabase {
  private courses = new Map<string, Course>();
  private students = new Map<string, Student>();
  private assignments = new Map<string, Assignment>();

  constructor() {
    // Initialize with sample data
    sampleCourses.forEach(course => this.courses.set(course.id, course));
    sampleStudents.forEach(student => this.students.set(student.id, student));
    sampleAssignments.forEach(assignment => this.assignments.set(assignment.id, assignment));
  }

  // Course operations
  getCourse(id: string): Course | null {
    return this.courses.get(id) || null;
  }

  getAllCourses(): Course[] {
    return Array.from(this.courses.values());
  }

  addCourse(course: Course): void {
    this.courses.set(course.id, course);
  }

  // Student operations
  getStudent(id: string): Student | null {
    return this.students.get(id) || null;
  }

  getAllStudents(): Student[] {
    return Array.from(this.students.values());
  }

  addStudent(student: Student): void {
    this.students.set(student.id, student);
  }

  // Assignment operations
  getAssignment(id: string): Assignment | null {
    return this.assignments.get(id) || null;
  }

  getAssignmentsByCourse(courseId: string): Assignment[] {
    return Array.from(this.assignments.values()).filter(a => a.courseId === courseId);
  }

  addAssignment(assignment: Assignment): void {
    this.assignments.set(assignment.id, assignment);
  }

  // Statistics
  getStats() {
    return {
      totalCourses: this.courses.size,
      totalStudents: this.students.size,
      totalAssignments: this.assignments.size,
      activeCourses: Array.from(this.courses.values()).filter(c => c.isActive).length
    };
  }
}

// Export singleton instance
export const mockDb = new MockDatabase();

// Export types
export type { Course, Student, Assignment };
