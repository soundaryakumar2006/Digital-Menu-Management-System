package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepo extends JpaRepository<Cart,Integer> {

}
