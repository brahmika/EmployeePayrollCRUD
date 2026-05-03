let employeePayrollList = [];

window.addEventListener("DOMContentLoaded", () => {

  // UC3 Requirement: Reset edit state
  localStorage.removeItem("editEmp");

  employeePayrollList = getEmployeePayrollDataFromStorage();

  document.querySelector(".emp-count").textContent =
    employeePayrollList.length;

  createInnerHtml();
});

const getEmployeePayrollDataFromStorage = () => {
  let empList = JSON.parse(localStorage.getItem("EmployeePayrollList"));
  return empList ? empList : [];
};

const createInnerHtml = () => {
  let innerHtml = "";

  for (const emp of employeePayrollList) {
    innerHtml += `
      <tr>
        <td>${emp._name}</td>
        <td>${emp._gender}</td>
        <td>${getDepartmentHtml(emp._department)}</td>
        <td>₹${emp._salary}</td>
        <td>${formatDate(emp._startDate)}</td>
      </tr>
    `;
  }

  document.querySelector("#table-display").innerHTML = innerHtml;
};

const getDepartmentHtml = (deptList) => {
  if (!deptList) return "";

  let deptHtml = "";
  for (const dept of deptList) {
    deptHtml += `<span class="dept-label">${dept}</span>`;
  }
  return deptHtml;
};

const formatDate = (date) => {
  if (!date) return "";

  try {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return date;
  }
};