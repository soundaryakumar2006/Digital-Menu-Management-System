package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Foodtype;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FoodtypeRepo extends JpaRepository<Foodtype,Integer> {
}
