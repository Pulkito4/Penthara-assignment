// Created a mock database (in-memory) for the assignment because it was simpler than setting up even a mock server and db using the json-server package
// Each employee has id, name , role, department
let employees = [
	{
		id: 1,
		name: "Pulkit Goyal",
		role: "Frontend Developer",
		department: "Engineering",
	},
	{
		id: 2,
		name: "John Doe",
		role: "Backend Developer",
		department: "Engineering",
	},
	{
		id: 3,
		name: "Jane Smith",
		role: "UI/UX Designer",
		department: "Design",
	},
	{
		id: 4,
		name: "Captain Kirk",
		role: "Product Manager",
		department: "Product",
	},
	{
		id: 5,
		name: "Max Payne",
		role: "Marketing Specialist",
		department: "Marketing",
	},
	{
		id: 6,
		name: "Bruce Wayne",
		role: "DevOps Engineer",
		department: "Engineering",
	},
	{ id: 7, name: "Peter Parker", role: "HR Manager", department: "People" },
];

/** Helper to simulate API delay to mimic real world scenario (can be useful to display loading components) */
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * Fetches all employees
 * @returns {Promise<Array<Object>>} A list of employees
 */
export const getEmployees = async () => {
	await delay(300);
	// return a copy so as to not change the original simulated list of employees
	return [...employees];
};

/**
 * Adds a new employee
 * @param {Object} employeeData - The new employee's data (name, role, department)
 * @returns {Promise<Object>} The newly created employee
 */
export const addEmployee = async (employeeData) => {
	await delay(300);
	// Find the highest current ID and add 1 or simply assign 1 if no employees exist
	const newId = employees.length
		? Math.max(...employees.map((e) => e.id)) + 1
		: 1;
	const newEmployee = { id: newId, ...employeeData };
	employees.push(newEmployee);
	return newEmployee;
};

/**
 * Updates an existing employee by id
 * @param {number} id - The ID of the employee to update
 * @param {Object} updatedData - The new data for the employee
 * @returns {Promise<Object>} The updated employee
 */
export const updateEmployee = async (id, updatedData) => {
	await delay(300);
	let employeeToUpdate = employees.find((e) => e.id === id);
	if (employeeToUpdate) {
		Object.assign(employeeToUpdate, updatedData);
		return { ...employeeToUpdate };
	}
	throw new Error("Employee not found");
};

/**
 * Deletes an employee by id
 * @param {number} id - The ID of the employee to delete
 * @returns {Promise<boolean>} True if successful
 */
export const deleteEmployee = async (id) => {
	await delay(200);
	const initialLength = employees.length;
	employees = employees.filter((emp) => emp.id !== id);

	// Check if an employee was actually deleted
	if (employees.length < initialLength) {
		return true;
	}
	throw new Error("Employee not found for deletion");
};
