package com.DigitalMenuBackEnd.Repository;

import com.DigitalMenuBackEnd.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepo extends JpaRepository<Category,Integer> {
}
