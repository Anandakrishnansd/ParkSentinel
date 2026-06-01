package com.parksentinel.repository;

import com.parksentinel.model.Alert;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface AlertRepository extends MongoRepository<Alert, String> {
    List<Alert> findByResolvedFalse();
    List<Alert> findByBikeId(String bikeId);
}
