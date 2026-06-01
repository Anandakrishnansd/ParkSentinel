package com.parksentinel.controller;

import com.parksentinel.model.ParkingSlot;
import com.parksentinel.repository.ParkingSlotRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/parking")
public class ParkingController {

    @Autowired
    private ParkingSlotRepository parkingSlotRepository;

    @GetMapping("/status")
    public ResponseEntity<List<ParkingSlot>> getAllSlotsStatus() {
        return ResponseEntity.ok(parkingSlotRepository.findAll());
    }

    @PostMapping("/lock")
    public ResponseEntity<?> lockSlot(@RequestBody Map<String, String> request) {
        String slotId = request.get("slotId");
        Optional<ParkingSlot> slotOpt = parkingSlotRepository.findById(slotId);

        if (slotOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Parking slot not found!");
        }

        ParkingSlot slot = slotOpt.get();
        slot.setLocked(true);
        parkingSlotRepository.save(slot);

        return ResponseEntity.ok(slot);
    }

    @PostMapping("/unlock")
    public ResponseEntity<?> unlockSlot(@RequestBody Map<String, String> request) {
        String slotId = request.get("slotId");
        String qrToken = request.get("qrToken"); // For authentication verification

        Optional<ParkingSlot> slotOpt = parkingSlotRepository.findById(slotId);

        if (slotOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Parking slot not found!");
        }

        // Mock verification of QR Code
        ParkingSlot slot = slotOpt.get();
        slot.setLocked(false);
        slot.setOccupied(false);
        slot.setOccupiedByUserId(null);
        parkingSlotRepository.save(slot);

        return ResponseEntity.ok(slot);
    }
}
