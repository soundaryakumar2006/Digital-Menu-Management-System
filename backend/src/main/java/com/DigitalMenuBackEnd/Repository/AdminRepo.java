package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AdminRepo extends JpaRepository<Admin,Integer> {
    Optional<Admin> findByEmail(String email);


}
