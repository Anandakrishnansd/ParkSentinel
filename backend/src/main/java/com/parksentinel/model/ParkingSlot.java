package com.parksentinel.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Document(collection = "parking_slots")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParkingSlot {
    @Id
    private String id;
    private String slotNumber;
    private boolean occupied;
    private boolean locked;
    private String occupiedByUserId;
    private String rfidTag;
    private double vibrationLevel;
    private double batteryPercentage;
    private String lastUpdated;
}
