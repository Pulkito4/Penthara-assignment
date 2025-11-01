# Employee Directory

A simple React application for submission of assignment as part of recruitment process that allows users to manage a list of employees. The app supports simple CRUD operations on employee records with overengineering stuff and sticking to the problem statement scope.

## Features

* View Employees: Displays the full list of employees in a responsive card grid.

* Search: Filter the list in real-time by employee name or department.

* Add Employee: Add a new employee to the directory using a modal form.

* Edit Employee: Update an existing employee's details in the same modal form.

* Delete Employee: Remove an employee with a confirmation dialog to prevent accidents. (*Used Alert-Dialog component for this*)

## Tech Used

* React (using Vite)

* shadcn/ui (for all UI components like cards, buttons, dialogs)

* Tailwind CSS (for all styling and layout)

## How to Run

1. Clone the repository.

2. Install dependencies:
```
npm install
```

3. Run the development server:
```
npm run dev
```

## Notes & Thought Process

Here are a few key decisions I made while building the project:

* In-Memory Service (No Database) :
To fulfill the assignment requirements without needing a backend, the project uses a mock service file at ```src/services/employeeService.js.``` This file simulates asynchronous API calls (adds, edits, etc.) with a small delay. 

*There was also the option to use json-server library to mock a proper server and api setup but I skipped it as it would've been a tad bit complex? (we would have to run the server in another terminal and all, not much but still i skipped it.)*

**Note**: Because the data is in-memory, any changes you make will be reset if you reload the page.

* Modal for Forms (No Routing) : 
Instead of setting up React Router for separate ```/add``` and ```/edit``` pages, I used a single modal (Shadcn's Dialog) for both actions. This keeps the application a fast and simple single page. I felt having routing for this would have been overkill considering the scope of the problem statement.

* No Authentication or other such logic implemented as it wasn't mentioned explicitly in the assignment, otherwise the add, update and delete operations would typically require proper auth.


## Future Improvements

If I were to continue building this, the next steps would be:

* Persist Data: Use localStorage to save changes in the browser, or connect the service to a real backend like Firebase or Supabase.

* Form Validation: Add client-side validation to the EmployeeForm using a library like zod and react-hook-form.
* UI Improvement: Ofc i went ahead with a very simple and minimalist UI, and we can improve it quite a lot, with loading skeletons instead of just having the word "loading" popping up, customizing the background, font and what not. We can even go above and beyond and use libraries like framer-motion and GSAP for extraordinary animations and 3D UI.