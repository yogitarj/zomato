
package com.example.zomato.model;

import jakarta.persistence.*;

@Entity
@Table(name="order_items")
public class OrderItem {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne @JoinColumn(name="order_id")
  private Order order;

  @ManyToOne @JoinColumn(name="restaurant_id")
  private Restaurant restaurant;

  @ManyToOne @JoinColumn(name="menu_item_id")
  private MenuItem menuItem;

  private Integer quantity;
  private Double lineTotal;

  public Long getId(){return id;}
  public Order getOrder(){return order;}
  public void setOrder(Order o){this.order=o;}
  public Restaurant getRestaurant(){return restaurant;}
  public void setRestaurant(Restaurant r){this.restaurant=r;}
  public MenuItem getMenuItem(){return menuItem;}
  public void setMenuItem(MenuItem m){this.menuItem=m;}
  public Integer getQuantity(){return quantity;}
  public void setQuantity(Integer q){this.quantity=q;}
  public Double getLineTotal(){return lineTotal;}
  public void setLineTotal(Double l){this.lineTotal=l;}
}
