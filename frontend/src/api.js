import axios from "axios";

// const API_BASE_URL = "http://127.0.0.1:8000";

export const getEmployees = () => axios.get(`${API_BASE_URL}/employees`);

export const addEmployee = (employee) =>
  axios.post(`${API_BASE_URL}/employees`, employee);

export const deleteByAgeRange = (age_from, age_to) =>
  axios.delete(`${API_BASE_URL}/employees/age-range`, {
    params: { age_from, age_to },
  });

export const updateSalary = (name, salary) =>
  axios.put(`${API_BASE_URL}/employees/${name}/salary`, { salary });