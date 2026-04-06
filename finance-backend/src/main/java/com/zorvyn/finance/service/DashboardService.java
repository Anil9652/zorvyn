package com.zorvyn.finance.service;

import com.zorvyn.finance.dto.DashboardSummaryResponse;
import com.zorvyn.finance.dto.FinancialRecordResponse;
import com.zorvyn.finance.enums.RecordType;
import com.zorvyn.finance.repository.FinancialRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final FinancialRecordRepository recordRepository;
    private final FinancialRecordService recordService;

    public DashboardSummaryResponse getDashboardSummary(Long userId) {
        BigDecimal totalIncome = recordRepository.sumByType(userId, RecordType.INCOME);
        if (totalIncome == null) {
            totalIncome = BigDecimal.ZERO;
        }

        BigDecimal totalExpenses = recordRepository.sumByType(userId, RecordType.EXPENSE);
        if (totalExpenses == null) {
            totalExpenses = BigDecimal.ZERO;
        }

        BigDecimal netBalance = totalIncome.subtract(totalExpenses);

        var categoryTotals = recordRepository.getCategoryTotals(userId);
        var monthlyTrends = recordRepository.getMonthlyTrends(userId);
        var recentActivity = recordRepository.findRecentActivity(userId).stream()
                .map(recordService::mapToFinancialRecordResponse)
                .collect(Collectors.toList());

        return DashboardSummaryResponse.builder()
                .totalIncome(totalIncome)
                .totalExpenses(totalExpenses)
                .netBalance(netBalance)
                .categoryTotals(categoryTotals)
                .monthlyTrends(monthlyTrends)
                .recentActivity(recentActivity)
                .build();
    }
}
