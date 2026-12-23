package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Foodprep;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodprepRepo extends JpaRepository<Foodprep,Integer> {

    List<Foodprep> findByChefEmailAndCartStatus(String email,String status);

}
