const API_URL = "http://localhost:1010/employees/";

async function loadEmployees() {
  const response = await fetch(API_URL);
  const employees = await response.json();
  const table = document.getElementById("employeeTable");
  table.innerHTML = "";

  employees.forEach(emp => {
    let row = `<tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.salary}</td>
        <td>
          <button onclick="editEmployee(${emp.id}, '${emp.name}', ${emp.salary})">Edit</button>
          <button onclick="deleteEmployee(${emp.id})" style="background:red;">Delete</button>
        </td>
      </tr>`;
    table.innerHTML += row;
  });
}

async function saveEmployee() {
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const salary = document.getElementById("salary").value;

  const emp = { id, name, salary };

  let method ="POST";
  let url = API_URL; 

  await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emp)
  });

  clearForm();
  loadEmployees();
}

async function updateEmployee() {
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const salary = document.getElementById("salary").value;

  const emp = { id, name, salary };

  let method ="PUT";
  let url = API_URL + id;

  await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emp)
  });

  clearForm();
  loadEmployees();
}

async function deleteEmployee(id) {
  await fetch(API_URL + "delete/" + id, { method: "DELETE" });
  loadEmployees();
}

function editEmployee(id, name, salary) {
  document.getElementById("id").value = id;
  document.getElementById("name").value = name;
  document.getElementById("salary").value = salary;
}

function clearForm() {
  document.getElementById("id").value = "";
  document.getElementById("name").value = "";
  document.getElementById("salary").value = "";
}

loadEmployees();
