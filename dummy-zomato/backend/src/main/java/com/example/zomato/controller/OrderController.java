
package com.example.zomato.controller;

import com.example.zomato.model.*;
import com.example.zomato.repo.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
public class OrderController {

  private final OrderRepository orderRepo;
  private final RestaurantRepository restaurantRepo;
  private final MenuItemRepository menuRepo;

  public OrderController(OrderRepository orderRepo, RestaurantRepository restaurantRepo, MenuItemRepository menuRepo) {
    this.orderRepo = orderRepo;
    this.restaurantRepo = restaurantRepo;
    this.menuRepo = menuRepo;
  }

  static class OrderRequest {
    public String customerName;
    public String address;
    public String phone;
    public List<Item> items;
    static class Item {
      public Long restaurantId;
      public Long menuItemId;
      public Integer quantity;
    }
  }

  @PostMapping("/orders")
  public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest req){
    Order order = new Order();
    order.setCustomerName(req.customerName);
    order.setAddress(req.address);
    order.setPhone(req.phone);

    double total = 0.0;
    List<OrderItem> items = new ArrayList<>();
    for (OrderRequest.Item i : req.items) {
      Restaurant r = restaurantRepo.findById(i.restaurantId).orElseThrow();
      MenuItem m = menuRepo.findById(i.menuItemId).orElseThrow();
      OrderItem oi = new OrderItem();
      oi.setOrder(order);
      oi.setRestaurant(r);
      oi.setMenuItem(m);
      oi.setQuantity(i.quantity);
      double line = m.getPrice() * i.quantity;
      oi.setLineTotal(line);
      items.add(oi);
      total += line;
    }
    order.setItems(items);
    order.setTotal(total);
    Order saved = orderRepo.save(order);
    return ResponseEntity.ok(saved);
  }

  @GetMapping("/orders/{id}")
  public ResponseEntity<Order> getOrder(@PathVariable Long id){
    return orderRepo.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
  }

  @GetMapping("/orders")
  public List<Order> allOrders(){
    return orderRepo.findAll();
  }
}
