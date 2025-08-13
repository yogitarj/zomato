
package com.example.zomato.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name="orders")
public class Order {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String customerName;
  private String address;
  private String phone;
  private Double total;
  private LocalDateTime createdAt = LocalDateTime.now();

  @OneToMany(mappedBy="order", cascade=CascadeType.ALL, orphanRemoval=true)
  private List<OrderItem> items = new ArrayList<>();

  public Long getId(){return id;}
  public String getCustomerName(){return customerName;}
  public void setCustomerName(String n){this.customerName=n;}
  public String getAddress(){return address;}
  public void setAddress(String a){this.address=a;}
  public String getPhone(){return phone;}
  public void setPhone(String p){this.phone=p;}
  public Double getTotal(){return total;}
  public void setTotal(Double t){this.total=t;}
  public LocalDateTime getCreatedAt(){return createdAt;}
  public List<OrderItem> getItems(){return items;}
  public void setItems(List<OrderItem> items){this.items=items; if(items!=null) items.forEach(i->i.setOrder(this));}
}
