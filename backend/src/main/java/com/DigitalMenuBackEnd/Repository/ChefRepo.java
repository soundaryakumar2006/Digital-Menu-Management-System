package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Chef;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChefRepo extends JpaRepository<Chef,Integer> {

    Optional<Chef> findByEmail(String email);
}
