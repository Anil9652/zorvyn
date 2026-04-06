package com.zorvyn.finance.dto;

import com.zorvyn.finance.enums.RecordType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MonthlyTrendDTO {
    private Integer year;
    private Integer month;
    private RecordType type;
    private BigDecimal amount;
}
