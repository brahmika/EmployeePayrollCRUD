let employeePayrollList = [];

window.addEventListener("DOMContentLoaded", () => {
  employeePayrollList = getEmployeePayrollDataFromStorage();
  document.querySelector(".emp-count").textContent = employeePayrollList.length;
  createInnerHtml();
  localStorage.removeItem("editEmp");
});

const getEmployeePayrollDataFromStorage = () => {
  const employeePayrollList = JSON.parse(localStorage.getItem("EmployeePayrollList"));
  return employeePayrollList ? employeePayrollList : [];
};

const createInnerHtml = () => {
  let innerHtml = "";

  for (const employeePayrollData of employeePayrollList) {
    innerHtml += `
      <tr>
        <td>${employeePayrollData._name}</td>
        <td>${employeePayrollData._gender}</td>
        <td>${getDepartmentHtml(employeePayrollData._department)}</td>
        <td>₹${employeePayrollData._salary}</td>
        <td>${stringifyDate(employeePayrollData._startDate)}</td>
        <td>
          <button onclick="remove(this)" id="${employeePayrollData._id}" class="action-btn">Delete</button>
          <button onclick="update(this)" id="${employeePayrollData._id}" class="action-btn">Edit</button>
        </td>
      </tr>
    `;
  }

  document.querySelector("#table-display").innerHTML = innerHtml;
};

const getDepartmentHtml = (departmentList) => {
  if (!departmentList) return "";

  let departmentHtml = "";
  for (const department of departmentList) {
    departmentHtml += `<span class="dept-label">${department}</span>`;
  }

  return departmentHtml;
};

const remove = (node) => {
  let employeePayrollData = employeePayrollList.find(
    (empData) => empData._id == node.id
  );

  if (!employeePayrollData) return;

  const index = employeePayrollList
    .map((empData) => empData._id)
    .indexOf(employeePayrollData._id);

  employeePayrollList.splice(index, 1);
  localStorage.setItem("EmployeePayrollList", JSON.stringify(employeePayrollList));

  document.querySelector(".emp-count").textContent = employeePayrollList.length;
  createInnerHtml();
};

const update = (node) => {
  let employeePayrollData = employeePayrollList.find(
    (empData) => empData._id == node.id
  );

  if (!employeePayrollData) return;

  localStorage.setItem("editEmp", JSON.stringify(employeePayrollData));
  window.location.replace(siteProperties.add_emp_payroll_page);
};