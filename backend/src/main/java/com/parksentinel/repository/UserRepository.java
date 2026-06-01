package com.parksentinel.repository;

import com.parksentinel.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
    Optional<User> findByRfid(String rfid);
    Optional<User> findByQrCodeToken(String qrCodeToken);
}
