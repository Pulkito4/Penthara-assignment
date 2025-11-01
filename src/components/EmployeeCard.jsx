import React from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
	CardFooter,
} from "./ui/card";
import { Button } from "./ui/button";

const EmployeeCard = ({ employee, onEdit, onDelete }) => {
	return (
		<Card className="flex flex-col justify-between">
			<div>
				<CardHeader>
					<div className="flex items-start justify-between gap-2">
						<div>
							<CardTitle>{employee.name}</CardTitle>
							<CardDescription>{employee.role}</CardDescription>
						</div>
						<span className="inline-flex items-center rounded-full bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
							{employee.department}
						</span>
					</div>
				</CardHeader>
				<CardContent>
					<p className="text-sm text-muted-foreground">
						Employee ID: {employee.id}
					</p>
				</CardContent>
			</div>
			<CardFooter className="gap-2">
				<Button variant="outline" onClick={() => onEdit(employee)}>
					Edit
				</Button>
				<Button
					variant="destructive"
					onClick={() => onDelete(employee.id)}>
					Delete
				</Button>
			</CardFooter>
		</Card>
	);
};

export default EmployeeCard;
