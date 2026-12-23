package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Products;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductsRepo extends JpaRepository<Products,Integer> {

    List<Products> findByPtype(String ptype);
}
