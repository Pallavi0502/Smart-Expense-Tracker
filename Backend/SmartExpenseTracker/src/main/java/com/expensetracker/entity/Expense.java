
package com.expensetracker.entity;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
   /* private Long id;

    private BigDecimal amount;
    private String category;
    private String description;
    private String type;
    private LocalDate date;*/
  //  --------------------------------------
    private Long id;
    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01",
    message = "Amount must be greater than zero")
private BigDecimal amount;

@NotBlank(message = "Category is required")
private String category;

private String description;

@NotBlank(message = "Type is required")
@Pattern(regexp = "INCOME|EXPENSE",
    message = "Type must be INCOME or EXPENSE")
private String type;

@NotNull(message = "Date is required")
private LocalDate date;
//-------------------------------------------------

    public Expense() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }
}
