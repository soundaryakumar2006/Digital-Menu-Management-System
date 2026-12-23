package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockRepo extends JpaRepository<Stock,Integer> {
}
