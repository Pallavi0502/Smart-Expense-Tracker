
package com.expensetracker.service;
import com.expensetracker.exception.ResourceNotFoundException;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.List;

import org.springframework.stereotype.Service;

import com.expensetracker.entity.Expense;
import com.expensetracker.repository.ExpenseRepository;
import com.expensetracker.exception.ResourceNotFoundException;
@Service
public class ExpenseService {

    private final ExpenseRepository repository;

    public ExpenseService(ExpenseRepository repository) {
        this.repository = repository;
    }

    // Add expense
    public Expense addExpense(Expense expense) {
        return repository.save(expense);
    }

    // Get all expenses
    public List<Expense> getAllExpenses() {
        return repository.findAll();
    }
/*------------------------------
    // Get expense by ID
    public Expense getExpenseById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Expense not found"));
    }
    -----------------------------*/
    public Expense getExpenseById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Expense not found with ID: " + id
                    )
                );
    }

    // Update expense
    public Expense updateExpense(Long id, Expense updatedExpense) {

        Expense existing = getExpenseById(id);

        existing.setAmount(updatedExpense.getAmount());
        existing.setCategory(updatedExpense.getCategory());
        existing.setDescription(updatedExpense.getDescription());
        existing.setType(updatedExpense.getType());
        existing.setDate(updatedExpense.getDate());

        return repository.save(existing);
    }
/*--------------------------------------
    // Delete expense
    public void deleteExpense(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Expense not found");
        }

        repository.deleteById(id);
    }
    ----------------------*/
    public void deleteExpense(Long id) {

        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException(
                "Expense not found with ID: " + id
            );
        }

        repository.deleteById(id);
    }

public Map<String, BigDecimal> getSummary() {

    List<Expense> expenses = repository.findAll();

    BigDecimal totalIncome = expenses.stream()
        .filter(e -> "INCOME".equals(e.getType()))
        .map(Expense::getAmount)
        .reduce(BigDecimal.ZERO, BigDecimal::add);

    BigDecimal totalExpenses = expenses.stream()
        .filter(e -> "EXPENSE".equals(e.getType()))
        .map(Expense::getAmount)
        .reduce(BigDecimal.ZERO, BigDecimal::add);

    BigDecimal balance = totalIncome.subtract(totalExpenses);

    Map<String, BigDecimal> summary = new HashMap<>();

    summary.put("totalIncome", totalIncome);
    summary.put("totalExpenses", totalExpenses);
    summary.put("balance", balance);

    return summary;
}

    
}
