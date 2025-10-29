import { useState, useEffect } from "react";
import {
	getEmployees,
	addEmployee,
	updateEmployee,
	deleteEmployee,
} from "@/services/employeeService";
import SearchBar from "@/components/SearchBar";
import EmployeeList from "@/components/EmployeeList";
import EmployeeForm from "@/components/EmployeeForm";
import { Button } from "@/components/ui/button";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function Directory() {
	const [employees, setEmployees] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [employeeToEdit, setEmployeeToEdit] = useState(null);

	const [isAlertOpen, setIsAlertOpen] = useState(false);
	const [employeeToDelete, setEmployeeToDelete] = useState(null);

	const loadData = async () => {
		try {
			const data = await getEmployees();
			setEmployees(data);
		} catch (err) {
			setError(err.message);
		} finally {
			if (isLoading) setIsLoading(false);
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	const filteredEmployees = employees.filter(
		(emp) =>
			emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			emp.department.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleAddNew = () => {
		setEmployeeToEdit(null);
		setIsModalOpen(true);
	};

	const handleEdit = (employee) => {
		setEmployeeToEdit(employee);
		setIsModalOpen(true);
	};

	const handleSave = async (formData) => {
		try {
			if (employeeToEdit) {
				await updateEmployee(employeeToEdit.id, formData);
			} else {
				await addEmployee(formData);
			}
			setIsModalOpen(false);
			setEmployeeToEdit(null);
			loadData();
		} catch (err) {
			console.error("Failed to save employee:", err);
			setError("Failed to save employee.");
		}
	};

	const handleDeleteClick = (id) => {
		setEmployeeToDelete(id);
		setIsAlertOpen(true);
	};

	const handleDeleteConfirm = async () => {
		if (employeeToDelete) {
			try {
				await deleteEmployee(employeeToDelete);
				loadData();
			} catch (err) {
				console.error("Failed to delete employee:", err);
				setError("Failed to delete employee.");
			} finally {
				setEmployeeToDelete(null);
				setIsAlertOpen(false);
			}
		}
	};

	if (isLoading) {
		return <div className="text-center p-10">Loading employees...</div>;
	}

	if (error) {
		return (
			<div className="text-center text-red-500 p-10">Error: {error}</div>
		);
	}

	return (
		<div className="container mx-auto p-4 md:p-8">
			<header className="mb-8">
				<h1 className="text-3xl font-bold tracking-tight">
					Employee Directory
				</h1>
				<p className="text-muted-foreground mt-1">
					Search, add, and manage employee details.
				</p>
			</header>

			<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
				<div className="sm:max-w-xs w-full">
					<SearchBar
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
					/>
				</div>
				<Button onClick={handleAddNew} className="w-full sm:w-auto">
					Add Employee
				</Button>
			</div>

			<EmployeeList
				employees={filteredEmployees}
				onEdit={handleEdit}
				onDelete={handleDeleteClick}
			/>

			<EmployeeForm
				isOpen={isModalOpen}
				setIsOpen={setIsModalOpen}
				onSave={handleSave}
				employeeToEdit={employeeToEdit}
			/>

			<AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you sure?</AlertDialogTitle>
						<AlertDialogDescription>
							This action cannot be undone. This will permanently
							delete the employee from the directory.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel
							onClick={() => setEmployeeToDelete(null)}>
							Cancel
						</AlertDialogCancel>
						<AlertDialogAction onClick={handleDeleteConfirm}>
							Continue
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			<footer className="text-center text-sm text-muted-foreground mt-8 p-4 border-t">
				<strong>Note:</strong> For an overview of the design choices
				(like the in-memory service and use of modals), please see the
				README.md file.
			</footer>
		</div>
	);
}

export default Directory;
