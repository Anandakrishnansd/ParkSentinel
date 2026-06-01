package com.parksentinel.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Value("${parksentinel.ai.service-url}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/predict-theft")
    public ResponseEntity<?> predictTheft(@RequestBody Map<String, Object> sensorData) {
        try {
            String url = aiServiceUrl + "/api/ai/predict-theft";
            ResponseEntity<Map> response = restTemplate.postForEntity(url, sensorData, Map.class);
            return ResponseEntity.ok(response.getBody());
        } catch (Exception e) {
            // Fallback mock logic if Flask AI service is offline
            Map<String, Object> fallback = new HashMap<>();
            double vibration = Double.parseDouble(sensorData.getOrDefault("vibration", 0.0).toString());
            int failedUnlocks = Integer.parseInt(sensorData.getOrDefault("failedUnlocks", 0).toString());
            boolean movedWithoutAuth = Boolean.parseBoolean(sensorData.getOrDefault("movedWithoutAuth", false).toString());

            double threatScore = 0.05; // 5% base risk
            if (vibration > 5.0) threatScore += 0.40;
            if (failedUnlocks > 2) threatScore += 0.30;
            if (movedWithoutAuth) threatScore += 0.25;

            fallback.put("threatScore", threatScore);
            fallback.put("status", threatScore > 0.60 ? "Possible theft attempt" : "Safe");
            fallback.put("action", threatScore > 0.60 ? "Trigger Alarm & Alert Owner" : "Monitor");
            fallback.put("isFallback", true);

            return ResponseEntity.ok(fallback);
        }
    }

    @GetMapping("/analytics")
    public ResponseEntity<?> getAnalytics() {
        try {
            String url = aiServiceUrl + "/api/ai/analytics";
            ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
            return ResponseEntity.ok(response.getBody());
        } catch (Exception e) {
            // Fallback mock data
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("peakHours", new String[]{"8 AM - 10 AM", "5 PM - 7 PM"});
            fallback.put("peakOccupancyRate", 0.88);
            fallback.put("averageSecuredTime", "4.2 hours");
            fallback.put("isFallback", true);
            return ResponseEntity.ok(fallback);
        }
    }
}
