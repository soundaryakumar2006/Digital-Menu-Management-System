package com.DigitalMenuBackEnd.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Setter
@Getter
public class Requestproduct {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int reqid;

    private String name;
    private String ptype;
    private String quantity;
    private String date;
    private String status;

    @ManyToOne
    private Chef chefs;

    public int getReqid() {
        return reqid;
    }

    public void setReqid(int reqid) {
        this.reqid = reqid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPtype() {
        return ptype;
    }

    public void setPtype(String ptype) {
        this.ptype = ptype;
    }

    public String getQuantity() {
        return quantity;
    }

    public void setQuantity(String quantity) {
        this.quantity = quantity;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Chef getChefs() {
        return chefs;
    }

    public void setChefs(Chef chefs) {
        this.chefs = chefs;
    }
}
