package com.zorvyn.finance.service;

import com.zorvyn.finance.dto.FinancialRecordRequest;
import com.zorvyn.finance.dto.FinancialRecordResponse;
import com.zorvyn.finance.entity.FinancialRecord;
import com.zorvyn.finance.entity.User;
import com.zorvyn.finance.enums.RecordType;
import com.zorvyn.finance.exception.ResourceNotFoundException;
import com.zorvyn.finance.repository.FinancialRecordRepository;
import com.zorvyn.finance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class FinancialRecordService {

    private final FinancialRecordRepository recordRepository;
    private final UserRepository userRepository;
    private final AuthService authService;

    public Page<FinancialRecordResponse> getRecords(Long userId, RecordType type, String category, LocalDate startDate, LocalDate endDate, Pageable pageable) {
        Page<FinancialRecord> records = recordRepository.findByFilters(userId, type, category, startDate, endDate, pageable);
        return records.map(this::mapToFinancialRecordResponse);
    }

    public FinancialRecordResponse getRecordById(Long id, Long userId) {
        FinancialRecord record = recordRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Financial record not found with id: " + id));
        return mapToFinancialRecordResponse(record);
    }

    public FinancialRecordResponse createRecord(Long userId, FinancialRecordRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        FinancialRecord record = FinancialRecord.builder()
                .amount(request.getAmount())
                .type(request.getType())
                .category(request.getCategory())
                .date(request.getDate())
                .notes(request.getNotes())
                .createdBy(user)
                .deleted(false)
                .build();

        FinancialRecord saved = recordRepository.save(record);
        return mapToFinancialRecordResponse(saved);
    }

    public FinancialRecordResponse updateRecord(Long id, FinancialRecordRequest request, Long userId) {
        FinancialRecord record = recordRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Financial record not found with id: " + id));

        record.setAmount(request.getAmount());
        record.setType(request.getType());
        record.setCategory(request.getCategory());
        record.setDate(request.getDate());
        record.setNotes(request.getNotes());

        FinancialRecord updated = recordRepository.save(record);
        return mapToFinancialRecordResponse(updated);
    }

    public void deleteRecord(Long id, Long userId) {
        FinancialRecord record = recordRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Financial record not found with id: " + id));
        record.setDeleted(true);
        recordRepository.save(record);
    }

    public FinancialRecordResponse mapToFinancialRecordResponse(FinancialRecord record) {
        return FinancialRecordResponse.builder()
                .id(record.getId())
                .amount(record.getAmount())
                .type(record.getType())
                .category(record.getCategory())
                .date(record.getDate())
                .notes(record.getNotes())
                .createdBy(authService.mapToUserResponse(record.getCreatedBy()))
                .createdAt(record.getCreatedAt())
                .updatedAt(record.getUpdatedAt())
                .build();
    }
}
