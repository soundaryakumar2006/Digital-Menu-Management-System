package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Retailer;
import com.DigitalMenuBackEnd.Entity.User;
import com.DigitalMenuBackEnd.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserRepo userRepo;

    @PostMapping("/AddUser")
    public ResponseEntity<?> AddUser(@RequestBody User obj)
    {
        userRepo.save(obj);
        return new ResponseEntity<>("User Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/GetUsers")
    public ResponseEntity<?> GetUsers()
    {
        var data=userRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @GetMapping("/GetUsersByEmail/{email}")
    public ResponseEntity<?> GetUsersByEmail(@PathVariable String email)
    {
        var data=userRepo.findByEmail(email);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/updateUserpassword/{newpwd}/{email}")
    public ResponseEntity<?> updateUserpassword(@RequestBody User obj, @PathVariable String newpwd, @PathVariable String email)
    {
        var data=userRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        if(data.getPassword().equals(obj.getPassword()))
        {
            data.setPassword(newpwd);
            userRepo.save(data);

            return new ResponseEntity<>("Password update successfully", HttpStatus.OK);
        }
        else
        {
            throw new RuntimeException("Invalid Old Password");
        }

    }

    @PutMapping("/updateUserProfile/{email}")
    public ResponseEntity<?> updateUserProfile(@RequestBody User obj, @PathVariable String email)
    {
        var data=userRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        data.setName(obj.getName());
        data.setAddress(obj.getAddress());
        data.setEmail(obj.getEmail());
        data.setPhone(obj.getPhone());
        userRepo.save(data);

        return new ResponseEntity<>("Profile update successfully", HttpStatus.OK);
    }

}
