import React from "react";

interface Person {
  id: number;
  name: string;
  job: string;
  company: string;
  location: string;
  lastLogin: string;
  favoriteColor: string;
}

const people: Person[] = [
  {
    id: 1,
    name: "Cy Ganderton",
    job: "Quality Control Specialist",
    company: "Littel, Schaden and Vandervort",
    location: "Canada",
    lastLogin: "12/16/2020",
    favoriteColor: "Blue",
  },
  {
    id: 2,
    name: "Hart Hagerty",
    job: "Desktop Support Technician",
    company: "Zemlak, Daniel and Leannon",
    location: "United States",
    lastLogin: "12/5/2020",
    favoriteColor: "Purple",
  },
  // ... add other people here
];

const TableComponent: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <table className="table table-xs">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Job</th>
            <th>Company</th>
            <th>Location</th>
            <th>Last Login</th>
            <th>Favorite Color</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <th>{person.id}</th>
              <td>{person.name}</td>
              <td>{person.job}</td>
              <td>{person.company}</td>
              <td>{person.location}</td>
              <td>{person.lastLogin}</td>
              <td>{person.favoriteColor}</td>
            </tr>
          ))}
        </tbody>
        
      </table>
    </div>
  );
};

export default TableComponent;
