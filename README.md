# Test-Driven Development (TDD) Practice Repository

This repository contains my personal implementation of standard coding Katas developed using strict **Test-Driven Development (TDD)** and **Clean Code** principles.

---

## 🎯 Purpose & Goals

The core focus of this repository is to practice building predictable, high-quality software through test-first engineering. Every feature or requirement added here follows the core TDD cycle (**Red -> Green -> Refactor**), emphasizing code readability, modularity, and atomic Git commit history.

---

## 🛠️ Tech Stack & Tools

- **Runtime Environment:** Node.js
- **Testing Framework:** Jest
- **Language:** JavaScript (ES6+) / TypeScript
- **Version Control:** Git

---

## 🔄 The TDD Workflow

1. **🔴 Red:** Write a single, focused unit test defining a clear expected behavior. Run the test suite to verify that it fails.
2. **🟢 Green:** Write the minimal amount of code required to make the failing test pass.
3. **🔵 Refactor:** Clean up the codebase (remove duplication, improve variable naming, enhance function structure) while keeping all tests passing.
4. **📦 Commit:** Create a micro-commit in Git documenting the exact behavioral change or refactoring step.

---

## 🧪 Requirements Practiced

- [x] **Empty Input Handling:** Returning default edge-case values for empty or missing arguments.
- [x] **Single Element Processing:** Handling base values correctly.
- [x] **Multiple Input Operations:** Processing multiple inputs separated by standard delimiters.
- [x] **Custom Delimiters & Formatting:** Parsing dynamic format constraints and custom user-defined separators.
- [x] **Error & Exception Handling:** Throwing meaningful errors for invalid inputs (e.g., handling negative numbers or invalid data structures).

---

## 🚀 How to Run locally

### 1. Clone the Repository
```bash
git clone <YOUR-REPOSITORY-URL>
cd <YOUR-REPOSITORY-FOLDER>