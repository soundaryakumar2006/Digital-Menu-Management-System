package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Products;
import com.DigitalMenuBackEnd.Repository.FormerRepo;
import com.DigitalMenuBackEnd.Repository.ProductsRepo;
import com.DigitalMenuBackEnd.Repository.RetailerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class ProductsController {

    @Autowired
    private ProductsRepo productsRepo;

    @Autowired
    private RetailerRepo retailerRepo;

    @Autowired
    private FormerRepo formerRepo;


    @PostMapping("/Addproducts")
    public ResponseEntity<?> Addproducts(@RequestBody Products obj)
    {
        obj.setStatus("Pending");
        productsRepo.save(obj);
        return new ResponseEntity<>("Products Ordered Successfully", HttpStatus.OK);
    }


    @GetMapping("/GetProducts")
    public ResponseEntity<?> GetProducts()
    {
        var data=productsRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @GetMapping("/GetProductsbyptype/{type}")
    public ResponseEntity<?> GetProductsbyptype(@PathVariable String type)
    {
        var data=productsRepo.findByPtype(type);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/ApproveProductsByFormerEmail/{email}")
    public ResponseEntity<?> ApproveProductsByFormerEmail(@PathVariable String email,@RequestBody Products obj)
    {
        var formers=formerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Former Email Not Found"));

        var products=productsRepo.findById(obj.getPid()).orElseThrow(()->new RuntimeException("Not Found"));
        products.setStatus("Recieved");
        products.setFormer(formers);

        productsRepo.save(products);
        return new ResponseEntity<>("Approved Successfully",HttpStatus.OK);
    }

    @PutMapping("/ApproveProductsByRetailerEmail/{email}")
    public ResponseEntity<?> ApproveProductsByRetailerEmail(@PathVariable String email,@RequestBody Products obj)
    {
        var data=retailerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Retailer Email Not Found"));

        var products=productsRepo.findById(obj.getPid()).orElseThrow(()->new RuntimeException("Not Found"));
        products.setStatus("Recieved");
        products.setRetailer(data);

        productsRepo.save(products);
        return new ResponseEntity<>("Approved Successfully",HttpStatus.OK);
    }

}
