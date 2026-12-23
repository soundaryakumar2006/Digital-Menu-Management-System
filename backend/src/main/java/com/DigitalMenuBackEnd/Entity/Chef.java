package com.DigitalMenuBackEnd.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class Chef {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int cid;
    private String name;
    private String phone;
    private String address;
    private String email;
    private String password;

    @ManyToOne
    private Category categorys;

    @OneToMany(mappedBy = "chef")
    @JsonIgnore
    List<Foodprep> foodprepList;

    @OneToMany(mappedBy = "chefs")
    @JsonIgnore
    List<Requestproduct> requestproducts;

    public int getCid() {   
        return cid;
    }

    public void setCid(int cid) {
        this.cid = cid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Category getCategorys() {
        return categorys;
    }

    public void setCategorys(Category categorys) {
        this.categorys = categorys;
    }

    public List<Foodprep> getFoodprepList() {
        return foodprepList;
    }

    public void setFoodprepList(List<Foodprep> foodprepList) {
        this.foodprepList = foodprepList;
    }

    public List<Requestproduct> getRequestproducts() {
        return requestproducts;
    }

    public void setRequestproducts(List<Requestproduct> requestproducts) {
        this.requestproducts = requestproducts;
    }
}
