
package com.example.zomato.model;

import jakarta.persistence.*;

@Entity
@Table(name="menu_items")
public class MenuItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(optional = false) @JoinColumn(name="restaurant_id")
  private Restaurant restaurant;

  private String name;
  private String description;
  private Double price;
  private Boolean veg;
  @Column(name="image_url")
  private String imageUrl;

  public Long getId(){return id;}
  public void setId(Long id){this.id=id;}
  public Restaurant getRestaurant(){return restaurant;}
  public void setRestaurant(Restaurant r){this.restaurant=r;}
  public String getName(){return name;}
  public void setName(String n){this.name=n;}
  public String getDescription(){return description;}
  public void setDescription(String d){this.description=d;}
  public Double getPrice(){return price;}
  public void setPrice(Double p){this.price=p;}
  public Boolean getVeg(){return veg;}
  public void setVeg(Boolean v){this.veg=v;}
  public String getImageUrl(){return imageUrl;}
  public void setImageUrl(String u){this.imageUrl=u;}
}
