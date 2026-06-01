package com.parksentinel.repository;

import com.parksentinel.model.ParkingSlot;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface ParkingSlotRepository extends MongoRepository<ParkingSlot, String> {
    Optional<ParkingSlot> findBySlotNumber(String slotNumber);
    Optional<ParkingSlot> findByRfidTag(String rfidTag);
}
