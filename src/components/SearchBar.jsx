import React from "react";
import { Input } from "./ui/input";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
	return (
		<Input
			type="text"
			placeholder="Search by name or department..."
			value={searchTerm}
			onChange={(e) => setSearchTerm(e.target.value)}
		/>
	);
};

export default SearchBar;