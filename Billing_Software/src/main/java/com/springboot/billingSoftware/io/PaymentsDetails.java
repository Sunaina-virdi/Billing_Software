package com.springboot.billingSoftware.io;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PaymentsDetails {

    private PaymentStatus status;
    
    public enum PaymentStatus {
        COMPLETED
    }
}
