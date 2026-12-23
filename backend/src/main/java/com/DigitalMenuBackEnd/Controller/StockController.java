package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Products;
import com.DigitalMenuBackEnd.Entity.Stock;
import com.DigitalMenuBackEnd.Repository.ProductsRepo;
import com.DigitalMenuBackEnd.Repository.StockRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class StockController {

    @Autowired
    private StockRepo stockRepo;

    @Autowired
    private ProductsRepo productsRepo;

    @PostMapping("/Addpstocks/{productid}")
    public ResponseEntity<?> Addpstocks(@RequestBody Stock obj, @PathVariable Integer productid)
    {
        var prd=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setProducts(prd);
        stockRepo.save(obj);
        return new ResponseEntity<>("Added  Successfully", HttpStatus.OK);
    }


    @GetMapping("/Getstocks")
    public ResponseEntity<?> Getstocks()
    {
        var data=stockRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

}
