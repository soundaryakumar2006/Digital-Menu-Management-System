package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodRepo extends JpaRepository<Food,Integer> {

    List<Food> findByCategoryCid(Integer cid);
}
