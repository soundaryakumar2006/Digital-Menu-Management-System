package com.DigitalMenuBackEnd.Controller;

import com.DigitalMenuBackEnd.Entity.Farmer;
import com.DigitalMenuBackEnd.Repository.FormerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class FormerController {

    @Autowired
    private FormerRepo formerRepo;

    @PostMapping("/AddFormer")
    public ResponseEntity<?> ResponseEntity(@RequestBody Farmer obj)
    {
        formerRepo.save(obj);
        return new ResponseEntity<>("Added Successfully", HttpStatus.OK);
    }

    @GetMapping("/getFormers")
    public ResponseEntity<?> getFormers()
    {
        var data=formerRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @GetMapping("/getFormersByEmail/{email}")
    public ResponseEntity<?> getFormersByEmail(@PathVariable String email)
    {
        var data=formerRepo.findByEmail(email);
        return new ResponseEntity<>(data,HttpStatus.OK);
    }

    @PutMapping("/updateFormerpassword/{newpwd}/{email}")
    public ResponseEntity<?> updateFormerpassword(@RequestBody Farmer obj, @PathVariable String newpwd, @PathVariable String email)
    {
        var data=formerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        if(data.getPassword().equals(obj.getPassword()))
        {
            data.setPassword(newpwd);
            formerRepo.save(data);

            return new ResponseEntity<>("Password update successfully", HttpStatus.OK);
        }
        else
        {
            throw new RuntimeException("Invalid Old Password");
        }

    }

    @PutMapping("/updateFormerProfile/{email}")
    public ResponseEntity<?> updateFormerProfile(@RequestBody Farmer obj, @PathVariable String email)
    {
        var data=formerRepo.findByEmail(email).orElseThrow(()->new RuntimeException("Not found"));
        data.setName(obj.getName());
        data.setAddress(obj.getAddress());
        data.setEmail(obj.getEmail());
        data.setPhone(obj.getPhone());

        formerRepo.save(data);

        return new ResponseEntity<>("Profile update successfully", HttpStatus.OK);


    }

}
