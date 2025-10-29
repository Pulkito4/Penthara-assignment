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
					<CardTitle>{employee.name}</CardTitle>
					<CardDescription>{employee.role}</CardDescription>
				</CardHeader>
				<CardContent>
					<p className="text-sm text-muted-foreground">
						{employee.department}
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
