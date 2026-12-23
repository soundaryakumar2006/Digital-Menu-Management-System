package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Admin;
import com.DigitalMenuBackEnd.Entity.Chef;
import com.DigitalMenuBackEnd.Repository.CategoryRepo;
import com.DigitalMenuBackEnd.Repository.ChefRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class ChefController {

    @Autowired
    private ChefRepo chefRepo;

    @Autowired
    private CategoryRepo categoryRepo;

    @PostMapping("/Addchef/{cid}")
    public ResponseEntity<?> Addchef(@RequestBody Chef obj,@PathVariable Integer cid)
    {
        var cat=categoryRepo.findById(cid).orElseThrow(()->new RuntimeException("Not Found"));
        obj.setCategorys(cat);

        chefRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/getchefs")
    public ResponseEntity<?> getchefs()
    {
        var data=chefRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @GetMapping("/getchefsbyEmail/{email}")
    public ResponseEntity<?> getchefsByEmail(@PathVariable String email)
    {
        var data=chefRepo.findByEmail(email);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/updateChefpassword/{newpwd}/{email}")
    public ResponseEntity<?> updateChefpassword(@RequestBody Chef obj, @PathVariable String newpwd, @PathVariable String email)
    {
        var admin=chefRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        if(admin.getPassword().equals(obj.getPassword()))
        {
            admin.setPassword(newpwd);
            chefRepo.save(admin);

            return new ResponseEntity<>("Password update successfully", HttpStatus.OK);
        }
        else
        {
            throw new RuntimeException("Invalid Old Password");
        }

    }

    @PutMapping("/updateChefprofile/{email}")
    public ResponseEntity<?> updateChefprofile(@RequestBody Chef obj, @PathVariable String email)
    {
        var data=chefRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
            data.setName(obj.getName());
            data.setAddress(obj.getAddress());
            data.setEmail(obj.getEmail());
            data.setPhone(obj.getPhone());
            chefRepo.save(data);

            return new ResponseEntity<>("Profile updated successfully", HttpStatus.OK);
    }

}
