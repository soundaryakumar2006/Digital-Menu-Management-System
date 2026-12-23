package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Category;
import com.DigitalMenuBackEnd.Entity.Food;
import com.DigitalMenuBackEnd.Entity.Foodtype;
import com.DigitalMenuBackEnd.Entity.Products;
import com.DigitalMenuBackEnd.Repository.CategoryRepo;
import com.DigitalMenuBackEnd.Repository.FoodRepo;
import com.DigitalMenuBackEnd.Repository.FoodtypeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class FoodController {

   @Autowired
    private FoodRepo foodRepo;

    @Autowired
    private FoodtypeRepo foodtypeRepo;
    @Autowired
    private CategoryRepo categoryRepo;

   @PostMapping("/Addfoods/{tid}/{cid}")
    public ResponseEntity<?> Addfoods(@RequestBody Food obj, @PathVariable Integer tid,@PathVariable Integer cid)
   {
       var type=foodtypeRepo.findById(tid).orElseThrow(()->new RuntimeException("Not Found"));
       obj.setFoodtype(type);

       var cat=categoryRepo.findById(cid).orElseThrow(()->new RuntimeException("Not Found"));
       obj.setCategory(cat);
       obj.setAvailability("Available");
       foodRepo.save(obj);
       return new ResponseEntity<>("Food Added Successfully", HttpStatus.OK);

   }

    @GetMapping("/GetFoods")
    public ResponseEntity<?> GetFoods()
    {
        var data=foodRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @GetMapping("/GetFoodsByCatId/{cid}")
    public ResponseEntity<?> GetFoodsByCatId(@PathVariable Integer cid)
    {
        var data=foodRepo.findByCategoryCid(cid);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/FoodstatusUnavailable/{foodid}")
    public ResponseEntity<?> FoodstatusUnavailable(@RequestBody Food obj,@PathVariable Integer foodid)
    {
        var foods=foodRepo.findById(foodid).orElseThrow(()->new RuntimeException("Not Found"));

       foods.setAvailability(obj.getAvailability());

        foodRepo.save(foods);
        return new ResponseEntity<>("Status Change Successfully",HttpStatus.OK);
    }

    @PutMapping("/Foodstatusavailable/{foodid}")
    public ResponseEntity<?> Foodstatusavailable(@RequestBody Food obj,@PathVariable Integer foodid)
    {
        var foods=foodRepo.findById(foodid).orElseThrow(()->new RuntimeException("Not Found"));

        foods.setAvailability(obj.getAvailability());

        foodRepo.save(foods);
        return new ResponseEntity<>("Status Change Successfully",HttpStatus.OK);
    }

    @PutMapping("/EditFoods/{foodid}/{catid}/{typeid}")
    public ResponseEntity<?> EditFoods(@RequestBody Food obj,@PathVariable Integer foodid,@PathVariable Integer catid,@PathVariable Integer typeid)
    {
        var foods=foodRepo.findById(foodid).orElseThrow(()->new RuntimeException("Not Found"));

        var cat=categoryRepo.findById(catid).orElseThrow(()->new RuntimeException("Not Found"));
        var type=foodtypeRepo.findById(typeid).orElseThrow(()->new RuntimeException("Not Found"));

        foods.setFoodtype(type);
        foods.setCategory(cat);
        foods.setName(obj.getName());
        foods.setPrice(obj.getPrice());
        foods.setImage(obj.getImage());
        foods.setDate(obj.getDate());

        foodRepo.save(foods);
        return new ResponseEntity<>("Food Updated Successfully",HttpStatus.OK);
    }

    @DeleteMapping("/DeleteFood/{fid}")
    public ResponseEntity<?> DeleteFood(@PathVariable Integer fid)
    {
        var foods=foodRepo.findById(fid).orElseThrow(()->new RuntimeException("Not Found"));
        foodRepo.delete(foods);
        return new ResponseEntity<>("Food Deleted Successfully",HttpStatus.OK);
    }

}
