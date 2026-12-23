package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FormerRepo extends JpaRepository<Farmer,Integer> {

    Optional<Farmer> findByEmail(String email);

}
