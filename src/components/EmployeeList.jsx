import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({ employees, onEdit, onDelete }) => {
	if (employees.length === 0) {
		return (
			<p className="text-center text-muted-foreground">
				No employees found.
			</p>
		);
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
			{employees.map((employee) => (
				<EmployeeCard
					key={employee.id}
					employee={employee}
					onEdit={onEdit}
					onDelete={onDelete}
				/>
			))}
		</div>
	);
};

export default EmployeeList;