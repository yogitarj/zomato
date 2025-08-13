
package com.example.zomato.model;

import jakarta.persistence.*;

@Entity
public class Restaurant {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String name;
  private String city;
  private Double rating;
  private String cuisine;
  @Column(name="image_url")
  private String imageUrl;

  public Long getId(){return id;}
  public void setId(Long id){this.id=id;}
  public String getName(){return name;}
  public void setName(String n){this.name=n;}
  public String getCity(){return city;}
  public void setCity(String c){this.city=c;}
  public Double getRating(){return rating;}
  public void setRating(Double r){this.rating=r;}
  public String getCuisine(){return cuisine;}
  public void setCuisine(String c){this.cuisine=c;}
  public String getImageUrl(){return imageUrl;}
  public void setImageUrl(String u){this.imageUrl=u;}
}
