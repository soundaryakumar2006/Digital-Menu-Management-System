package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Category;
import com.DigitalMenuBackEnd.Repository.CategoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class CategoryController {

    @Autowired
    private CategoryRepo categoryRepo;


    @PostMapping("/AddCategory")
    public ResponseEntity<?> AddCategory(@RequestBody Category obj)
    {
        categoryRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/GetCategory")
    public ResponseEntity<?> GetCategory()
    {
        var data=categoryRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

}
