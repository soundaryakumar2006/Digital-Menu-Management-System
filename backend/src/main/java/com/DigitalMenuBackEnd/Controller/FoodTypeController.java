package com.DigitalMenuBackEnd.Controller;
import com.DigitalMenuBackEnd.Entity.Foodtype;
import com.DigitalMenuBackEnd.Repository.FoodtypeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")

public class FoodTypeController {

    @Autowired
    private FoodtypeRepo foodtypeRepo;

    @PostMapping("/AddType")
    public ResponseEntity<?> AddType(@RequestBody Foodtype obj)
    {
        foodtypeRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }


    @GetMapping("/GetFoodType")
    public ResponseEntity<?> GetFoodType()
    {
        var data=foodtypeRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }


}
