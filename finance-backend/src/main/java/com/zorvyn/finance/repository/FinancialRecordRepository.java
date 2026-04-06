package com.zorvyn.finance.repository;

import com.zorvyn.finance.dto.CategoryTotalDTO;
import com.zorvyn.finance.dto.MonthlyTrendDTO;
import com.zorvyn.finance.entity.FinancialRecord;
import com.zorvyn.finance.enums.RecordType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface FinancialRecordRepository extends JpaRepository<FinancialRecord, Long> {

    @Query("SELECT fr FROM FinancialRecord fr WHERE fr.id = :id AND fr.deleted = false")
    Optional<FinancialRecord> findByIdAndDeletedFalse(@Param("id") Long id);

    @Query("SELECT fr FROM FinancialRecord fr WHERE fr.deleted = false AND fr.createdBy.id = :userId " +
           "AND (:type IS NULL OR fr.type = :type) " +
           "AND (:category IS NULL OR LOWER(fr.category) LIKE LOWER(CONCAT('%', :category, '%'))) " +
           "AND (:startDate IS NULL OR fr.date >= :startDate) " +
           "AND (:endDate IS NULL OR fr.date <= :endDate) " +
           "ORDER BY fr.date DESC")
    Page<FinancialRecord> findByFilters(
            @Param("userId") Long userId,
            @Param("type") RecordType type,
            @Param("category") String category,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate,
            Pageable pageable
    );

    @Query("SELECT SUM(fr.amount) FROM FinancialRecord fr WHERE fr.deleted = false AND fr.type = :type AND fr.createdBy.id = :userId")
    BigDecimal sumByType(@Param("userId") Long userId, @Param("type") RecordType type);

    @Query("SELECT new com.zorvyn.finance.dto.CategoryTotalDTO(fr.category, SUM(fr.amount)) " +
           "FROM FinancialRecord fr WHERE fr.deleted = false AND fr.createdBy.id = :userId " +
           "GROUP BY fr.category")
    List<CategoryTotalDTO> getCategoryTotals(@Param("userId") Long userId);

    @Query("SELECT new com.zorvyn.finance.dto.MonthlyTrendDTO(FUNCTION('YEAR', fr.date), FUNCTION('MONTH', fr.date), fr.type, SUM(fr.amount)) " +
           "FROM FinancialRecord fr WHERE fr.deleted = false AND fr.createdBy.id = :userId " +
           "GROUP BY FUNCTION('YEAR', fr.date), FUNCTION('MONTH', fr.date), fr.type " +
           "ORDER BY FUNCTION('YEAR', fr.date) DESC, FUNCTION('MONTH', fr.date) DESC")
    List<MonthlyTrendDTO> getMonthlyTrends(@Param("userId") Long userId);

    @Query("SELECT fr FROM FinancialRecord fr WHERE fr.deleted = false AND fr.createdBy.id = :userId " +
           "ORDER BY fr.date DESC LIMIT 10")
    List<FinancialRecord> findRecentActivity(@Param("userId") Long userId);
}
