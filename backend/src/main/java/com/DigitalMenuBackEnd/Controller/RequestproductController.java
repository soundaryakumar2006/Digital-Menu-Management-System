package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Products;
import com.DigitalMenuBackEnd.Entity.Requestproduct;
import com.DigitalMenuBackEnd.Repository.ChefRepo;
import com.DigitalMenuBackEnd.Repository.RequestproductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class RequestproductController {

    @Autowired
    private ChefRepo chefRepo;

    @Autowired
    private RequestproductRepo requestproductRepo;

    @PostMapping("/Requestproducts/{chefemail}")
    public ResponseEntity<?> Requestproducts(@RequestBody Requestproduct obj, @PathVariable String chefemail)
    {
        var chefs=chefRepo.findByEmail(chefemail).orElseThrow(()->new RuntimeException("Not found"));
        obj.setChefs(chefs);
        obj.setStatus("Pending");

        requestproductRepo.save(obj);
        return new ResponseEntity<>("Request Sent Successfully", HttpStatus.OK);
    }

    @GetMapping("/Getrequestproducts")
    public ResponseEntity<?> Getrequestproducts()
    {
        var data=requestproductRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/ApproveReqProductsByAdmin/{rid}")
    public ResponseEntity<?> ApproveReqProductsByAdmin(@PathVariable Integer rid)
    {

        var products=requestproductRepo.findById(rid).orElseThrow(()->new RuntimeException("Not Found"));
        products.setStatus("Approved");


        requestproductRepo.save(products);
        return new ResponseEntity<>("Approved Successfully",HttpStatus.OK);
    }

}
