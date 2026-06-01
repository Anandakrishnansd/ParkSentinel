package com.parksentinel.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Document(collection = "alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Alert {
    @Id
    private String id;
    private String alertType; // "Unauthorized Movement", "Vibration Alert", "Repeated Auth Failure"
    private String severity;  // "LOW", "MEDIUM", "HIGH"
    private String time;      // "10:30 PM" or timestamp
    private String bikeId;
    private String slotId;
    private String description;
    private boolean resolved;
    private LocalDateTime timestamp = LocalDateTime.now();
}
