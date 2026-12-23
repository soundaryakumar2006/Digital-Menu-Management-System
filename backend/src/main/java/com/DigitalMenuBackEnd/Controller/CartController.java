package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Cart;
import com.DigitalMenuBackEnd.Entity.Products;
import com.DigitalMenuBackEnd.Entity.User;
import com.DigitalMenuBackEnd.Repository.CartRepo;
import com.DigitalMenuBackEnd.Repository.FoodRepo;
import com.DigitalMenuBackEnd.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class CartController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private FoodRepo foodRepo;

    @Autowired
    private CartRepo cartRepo;

    @PostMapping("/AddCarts/{fid}/{uemail}")
    public ResponseEntity<?> AddCarts(@RequestBody Cart obj, @PathVariable Integer fid,@PathVariable String uemail)
    {
        var food=foodRepo.findById(fid).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setFood(food);

        var user=userRepo.findByEmail(uemail).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setUser(user);

        obj.setStatus("Pending");

        cartRepo.save(obj);
        return new ResponseEntity<>(" Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/getCarts")
    public ResponseEntity<?> getCarts()
    {
        var data=cartRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @DeleteMapping("/Deletecart/{cartid}")
    public ResponseEntity<?> Deletecart(@PathVariable Integer cartid)
    {
        var cart=cartRepo.findById(cartid).orElseThrow(()->new RuntimeException("Not Found"));
        cartRepo.delete(cart);
        return new ResponseEntity<>("Cart Remove Successfully",HttpStatus.OK);
    }

    @PutMapping("/FoodorderById/{id}")
    public ResponseEntity<?> FoodorderById(@PathVariable Integer id)
    {
        var foods=cartRepo.findById(id).orElseThrow(()->new RuntimeException(" Not Found"));

        foods.setStatus("Order");

        cartRepo.save(foods);
        return new ResponseEntity<>("Order Successfully",HttpStatus.OK);
    }

    @PutMapping("/FoodorderCompletedByCartid/{id}")
    public ResponseEntity<?> FoodorderCompletedByCartid(@PathVariable Integer id)
    {
        var foods=cartRepo.findById(id).orElseThrow(()->new RuntimeException(" Not Found"));

        foods.setStatus("Completed");

        cartRepo.save(foods);
        return new ResponseEntity<>("Completed",HttpStatus.OK);
    }

}
