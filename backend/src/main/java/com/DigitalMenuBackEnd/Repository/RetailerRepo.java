package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Retailer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RetailerRepo extends JpaRepository<Retailer,Integer> {

    Optional<Retailer> findByEmail(String email);
}
