package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Foodprep;
import com.DigitalMenuBackEnd.Repository.CartRepo;
import com.DigitalMenuBackEnd.Repository.ChefRepo;
import com.DigitalMenuBackEnd.Repository.FoodprepRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class FoodprepController {

    @Autowired
    private FoodprepRepo foodprepRepo;

    @Autowired
    private CartRepo cartRepo;

    @Autowired
    private ChefRepo chefRepo;

    @PostMapping("/AddFoodpredetails/{cartid}/{chefemail}")
    public ResponseEntity<?> AddFoodpredetails(@RequestBody Foodprep obj, @PathVariable Integer cartid,@PathVariable String chefemail)
    {
        var cart=cartRepo.findById(cartid).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setCart(cart);

        var chef=chefRepo.findByEmail(chefemail).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setChef(chef);

        var cartdetails=cart;
        cartdetails.setStatus("Preparing.....");

        cartRepo.save(cartdetails);

        foodprepRepo.save(obj);
        return new ResponseEntity<>("Food Preparing...", HttpStatus.OK);
    }

    @GetMapping("/GetFoodPrepare/{email}")
    public ResponseEntity<?> GetFoodPrepare(@PathVariable String email)
    {
        var data=foodprepRepo.findByChefEmailAndCartStatus(email,"Completed");
        return new ResponseEntity<>(data,HttpStatus.OK);
    }


}
