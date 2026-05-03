let isUpdate = false;
let employeePayrollObj = {};

window.addEventListener("DOMContentLoaded", () => {
  checkForUpdate();

  const name = document.querySelector("#name");
  const textError = document.querySelector(".text-error");

  name.addEventListener("input", function () {
    if (name.value.length === 0) {
      textError.textContent = "";
      return;
    }

    try {
      new EmployeePayrollData().name = name.value;
      textError.textContent = "";
    } catch (e) {
      textError.textContent = e;
    }
  });

  const salary = document.querySelector("#salary");
  const output = document.querySelector(".salary-output");

  output.textContent = salary.value;

  salary.addEventListener("input", function () {
    output.textContent = salary.value;
  });
});

const save = (event) => {
  event.preventDefault();
  event.stopPropagation();

  try {
    setEmployeePayrollObject();
    createAndUpdateStorage();
    resetForm();
    window.location.replace(siteProperties.home_page);
  } catch (e) {
    return;
  }
};

const setEmployeePayrollObject = () => {
  employeePayrollObj._name = getInputValueById("#name");
  employeePayrollObj._profilePic = getSelectedValues("[name=profile]").pop();
  employeePayrollObj._gender = getSelectedValues("[name=gender]").pop();
  employeePayrollObj._department = getSelectedValues("[name=department]");
  employeePayrollObj._salary = getInputValueById("#salary");
  employeePayrollObj._note = getInputValueById("#notes");

  let date =
    getInputValueById("#day") +
    " " +
    getInputValueById("#month") +
    " " +
    getInputValueById("#year");

  employeePayrollObj._startDate = date;
};

const createAndUpdateStorage = () => {
  let employeePayrollList = JSON.parse(localStorage.getItem("EmployeePayrollList"));

  if (employeePayrollList) {
    let employeePayrollData = employeePayrollList.find(
      (empData) => empData._id === employeePayrollObj._id
    );

    if (!employeePayrollData) {
      employeePayrollList.push(createEmployeePayrollData());
    } else {
      const index = employeePayrollList
        .map((empData) => empData._id)
        .indexOf(employeePayrollData._id);

      employeePayrollList.splice(index, 1, createEmployeePayrollData(employeePayrollData._id));
    }
  } else {
    employeePayrollList = [createEmployeePayrollData()];
  }

  localStorage.setItem("EmployeePayrollList", JSON.stringify(employeePayrollList));
};

const createEmployeePayrollData = (id) => {
  let employeePayrollData = new EmployeePayrollData();

  if (!id) {
    employeePayrollData.id = createNewEmployeeId();
  } else {
    employeePayrollData.id = id;
  }

  setEmployeePayrollData(employeePayrollData);
  return employeePayrollData;
};

const setEmployeePayrollData = (employeePayrollData) => {
  try {
    employeePayrollData.name = employeePayrollObj._name;
  } catch (e) {
    setTextValue(".text-error", e);
    throw e;
  }

  employeePayrollData.profilePic = employeePayrollObj._profilePic;
  employeePayrollData.gender = employeePayrollObj._gender;
  employeePayrollData.department = employeePayrollObj._department;
  employeePayrollData.salary = employeePayrollObj._salary;
  employeePayrollData.note = employeePayrollObj._note;

  try {
    employeePayrollData.startDate = new Date(employeePayrollObj._startDate);
  } catch (e) {
    setTextValue(".date-error", e);
    throw e;
  }
};

const createNewEmployeeId = () => {
  let empId = localStorage.getItem("EmployeeID");
  empId = !empId ? 1 : parseInt(empId) + 1;
  localStorage.setItem("EmployeeID", empId.toString());
  return empId;
};

const checkForUpdate = () => {
  const employeePayrollJson = localStorage.getItem("editEmp");

  isUpdate = employeePayrollJson ? true : false;

  if (!isUpdate) return;

  employeePayrollObj = JSON.parse(employeePayrollJson);
  setForm();
};

const setForm = () => {
  setValue("#name", employeePayrollObj._name);
  setSelectedValues("[name=profile]", employeePayrollObj._profilePic);
  setSelectedValues("[name=gender]", employeePayrollObj._gender);
  setSelectedValues("[name=department]", employeePayrollObj._department);
  setValue("#salary", employeePayrollObj._salary);
  setTextValue(".salary-output", employeePayrollObj._salary);
  setValue("#notes", employeePayrollObj._note);

  let date = stringifyDate(employeePayrollObj._startDate).split(" ");
  setValue("#day", date[0]);
  setValue("#month", date[1]);
  setValue("#year", date[2]);
};

const getSelectedValues = (propertyValue) => {
  let allItems = document.querySelectorAll(propertyValue);
  let selectedItems = [];

  allItems.forEach((item) => {
    if (item.checked) {
      selectedItems.push(item.value);
    }
  });

  return selectedItems;
};

const setSelectedValues = (propertyValue, value) => {
  let allItems = document.querySelectorAll(propertyValue);

  allItems.forEach((item) => {
    if (Array.isArray(value)) {
      if (value.includes(item.value)) {
        item.checked = true;
      }
    } else if (item.value === value) {
      item.checked = true;
    }
  });
};

const resetForm = () => {
  setValue("#name", "");
  unsetSelectedValues("[name=profile]");
  unsetSelectedValues("[name=gender]");
  unsetSelectedValues("[name=department]");
  setValue("#salary", "30000");
  setTextValue(".salary-output", "30000");
  setValue("#notes", "");
  setValue("#day", "1");
  setValue("#month", "Jan");
  setValue("#year", "2026");
  setTextValue(".text-error", "");
  setTextValue(".date-error", "");
};

const unsetSelectedValues = (propertyValue) => {
  let allItems = document.querySelectorAll(propertyValue);

  allItems.forEach((item) => {
    item.checked = false;
  });
};

const getInputValueById = (id) => document.querySelector(id).value;

const setValue = (id, value) => {
  document.querySelector(id).value = value;
};

const setTextValue = (id, value) => {
  document.querySelector(id).textContent = value;
};