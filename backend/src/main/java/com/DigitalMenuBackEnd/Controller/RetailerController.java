package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Retailer;
import com.DigitalMenuBackEnd.Repository.RetailerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class RetailerController {

    @Autowired
    private RetailerRepo retailerRepo;


    @PostMapping("/AddRetailer")
    public ResponseEntity<?> AddRetailer(@RequestBody Retailer obj)
    {
        retailerRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);

    }


    @GetMapping("/GetRetailer")
    public ResponseEntity<?> GetRetailer()
    {
        var data=retailerRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }


    @GetMapping("/GetRetailerByEmail/{email}")
    public ResponseEntity<?> GetRetailerByEmail(@PathVariable String email)
    {
        var data=retailerRepo.findByEmail(email);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/updateRetailerpassword/{newpwd}/{email}")
    public ResponseEntity<?> updateRetailerpassword(@RequestBody Retailer obj, @PathVariable String newpwd, @PathVariable String email)
    {
        var data=retailerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        if(data.getPassword().equals(obj.getPassword()))
        {
            data.setPassword(newpwd);
            retailerRepo.save(data);

            return new ResponseEntity<>("Password update successfully", HttpStatus.OK);
        }
        else
        {
            throw new RuntimeException("Invalid Old Password");
        }

    }

    @PutMapping("/updateRetailerProfile/{email}")
    public ResponseEntity<?> updateRetailerProfile(@RequestBody Retailer obj, @PathVariable String email)
    {
        var data=retailerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        data.setName(obj.getName());
        data.setAddress(obj.getAddress());
        data.setEmail(obj.getEmail());
        data.setPhone(obj.getPhone());
        retailerRepo.save(data);

        return new ResponseEntity<>("Profile update successfully", HttpStatus.OK);


    }

}
