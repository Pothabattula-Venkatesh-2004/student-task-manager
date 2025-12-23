import React from "react";

const FilterBar = ({ filter, setFilter, sort, setSort }) => {
  return (
    <div className="filter-bar">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="priority">Priority</option>
        <option value="dueDate">Due Date</option>
      </select>
    </div>
  );
};

export default FilterBar;
