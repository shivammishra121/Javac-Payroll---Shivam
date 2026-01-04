package com.javac.payroll.services;

import com.javac.payroll.models.Employee;
import com.javac.payroll.repositories.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee createEmployee(Employee employee) {
        if (employee.getJoiningDate() == null) {
            employee.setJoiningDate(LocalDate.now());
        }
        return employeeRepository.save(employee);
    }

    public Optional<Employee> updateEmployee(Long id, Employee employeeDetails) {
        return employeeRepository.findById(id).map(employee -> {
            employee.setName(employeeDetails.getName());
            employee.setEmail(employeeDetails.getEmail());
            employee.setEmployeeId(employeeDetails.getEmployeeId());
            employee.setDesignation(employeeDetails.getDesignation());
            employee.setDepartment(employeeDetails.getDepartment());
            employee.setLocation(employeeDetails.getLocation());
            if (employeeDetails.getJoiningDate() != null) {
                employee.setJoiningDate(employeeDetails.getJoiningDate());
            }
            employee.setBankName(employeeDetails.getBankName());
            employee.setAccountNumber(employeeDetails.getAccountNumber());
            employee.setPan(employeeDetails.getPan());
            employee.setUan(employeeDetails.getUan());
            employee.setPfNumber(employeeDetails.getPfNumber());
            employee.setStatus(employeeDetails.getStatus());
            return employeeRepository.save(employee);
        });
    }

    public boolean deleteEmployee(Long id) {
        return employeeRepository.findById(id).map(employee -> {
            employeeRepository.delete(employee);
            return true;
        }).orElse(false);
    }
}
