import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const EmployeeForm = ({ isOpen, setIsOpen, onSave, employeeToEdit }) => {
	const [formData, setFormData] = useState({
		name: "",
		role: "",
		department: "",
	});
	const [validationError, setValidationError] = useState("");

	const isEditMode = Boolean(employeeToEdit);

	// When 'employeeToEdit' prop changes, update the form
	useEffect(() => {
		if (isEditMode) {
			setFormData({
				name: employeeToEdit.name,
				role: employeeToEdit.role,
				department: employeeToEdit.department,
			});
		} else {
			// Reset for 'Add' mode
			setFormData({ name: "", role: "", department: "" });
		}
		setValidationError("");
	}, [employeeToEdit, isEditMode]);

	// Handle changes to any form field
	const handleChange = (e) => {
		const { id, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[id]: value,
		}));
		if (validationError) {
			setValidationError("");
		}
	};

	// Handle the form submission
	const handleSubmit = (e) => {
		e.preventDefault();
		const trimmedData = {
			name: formData.name.trim(),
			role: formData.role.trim(),
			department: formData.department.trim(),
		};
		const hasEmptyField = Object.values(trimmedData).some(
			(field) => field === ""
		);
		if (hasEmptyField) {
			setValidationError(
				"Please provide a value for each field before saving."
			);
			return;
		}
		onSave(trimmedData);
	};

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogContent className="sm:max-w-[425px]">
				<form onSubmit={handleSubmit}>
					<DialogHeader>
						<DialogTitle>
							{isEditMode ? "Edit Employee" : "Add New Employee"}
						</DialogTitle>
						<DialogDescription>
							{isEditMode
								? "Make changes to your employee's profile."
								: "Add a new employee to the directory."}
						</DialogDescription>
					</DialogHeader>

					<div className="grid gap-4 py-4">
						<div className="grid grid-cols-4 items-center gap-4">
							<Label htmlFor="name" className="text-right">
								Name
							</Label>
							<Input
								id="name"
								value={formData.name}
								onChange={handleChange}
								className="col-span-3"
								required
							/>
						</div>
						<div className="grid grid-cols-4 items-center gap-4">
							<Label htmlFor="role" className="text-right">
								Role
							</Label>
							<Input
								id="role"
								value={formData.role}
								onChange={handleChange}
								className="col-span-3"
								required
							/>
						</div>
						<div className="grid grid-cols-4 items-center gap-4">
							<Label htmlFor="department" className="text-right">
								Department
							</Label>
							<Input
								id="department"
								value={formData.department}
								onChange={handleChange}
								className="col-span-3"
								required
							/>
						</div>
						{validationError && (
							<p className="col-span-4 text-sm text-destructive">
								{validationError}
							</p>
						)}
					</div>

					<DialogFooter>
						<Button type="submit">Save changes</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};

export default EmployeeForm;
