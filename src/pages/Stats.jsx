
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";

const Stats = () => {
  const deptFaculty = [
    { name: "EE", faculty: 133 },
    { name: "CE", faculty: 109 },
    { name: "CT", faculty: 76 },
    { name: "EL", faculty: 96 },
    { name: "IT", faculty: 88 },
    { name: "ME", faculty: 77 },
  ];

  const programStudents = [
    { name: "EE", students: 559 },
    { name: "CE", students: 824 },
    { name: "EP", students: 838 },
    { name: "CT", students: 599 },
    { name: "ET", students: 837 },
    { name: "ME", students: 835 },
    { name: "IT", students: 289 },
  ];

  const degreeWise = [
    { name: "UG", value: 3200 },
    { name: "PG", value: 1589 },
  ];

  const COLORS = ["#FF8042", "#0088FE", "#00C49F", "#FFBB28"];

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Summary Cards */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold">Total Students</h2>
        <p className="text-3xl font-semibold">4789</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold">Total Employees</h2>
        <p className="text-3xl font-semibold">174</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold">Programs</h2>
        <p className="text-3xl font-semibold">10</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold">Departments</h2>
        <p className="text-3xl font-semibold">15</p>
      </div>

      {/* Degree Wise Students */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">Degree Wise Students</h2>
        <PieChart width={300} height={250}>
          <Pie data={degreeWise} dataKey="value" nameKey="name" outerRadius={90} label>
            {degreeWise.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Department Wise Faculty */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">Department Wise Faculty</h2>
        <BarChart width={400} height={250} data={deptFaculty}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="faculty" fill="#82ca9d" />
        </BarChart>
      </div>

      {/* Program Wise Students */}
      <div className="bg-white p-4 rounded-xl shadow col-span-2">
        <h2 className="text-lg font-semibold mb-2">Program Wise Students</h2>
        <BarChart width={800} height={300} data={programStudents}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="students" fill="#8884d8" />
        </BarChart>
      </div>
    </div>
  );
};

export default Stats;
