
package com.expensetracker.controller;
import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.Map;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.*;

import com.expensetracker.entity.Expense;
import com.expensetracker.service.ExpenseService;


@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/api/expenses")

public class ExpenseController {

    private final ExpenseService service;

    public ExpenseController(ExpenseService service) {
        this.service = service;
    }
    @GetMapping("/summary")
    public Map<String, BigDecimal> getSummary() {
        return service.getSummary();
    }

    // CREATE
    @PostMapping
    public Expense addExpense(@Valid @RequestBody Expense expense) {
        return service.addExpense(expense);
    }

    // READ ALL
    @GetMapping
    public List<Expense> getAllExpenses() {
        return service.getAllExpenses();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public Expense getExpenseById(@PathVariable Long id) {
        return service.getExpenseById(id);
    }

    // UPDATE
 
    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Expense expense) {

        return service.updateExpense(id, expense);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public String deleteExpense(@PathVariable Long id) {
        service.deleteExpense(id);
        return "Expense deleted successfully";
    }
}
