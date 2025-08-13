
package com.example.zomato.controller;

import com.example.zomato.model.MenuItem;
import com.example.zomato.model.Restaurant;
import com.example.zomato.repo.MenuItemRepository;
import com.example.zomato.repo.RestaurantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
public class RestaurantController {

  private final RestaurantRepository restaurantRepo;
  private final MenuItemRepository menuRepo;

  public RestaurantController(RestaurantRepository restaurantRepo, MenuItemRepository menuRepo){
    this.restaurantRepo = restaurantRepo;
    this.menuRepo = menuRepo;
  }

  @GetMapping("/restaurants")
  public List<Restaurant> allRestaurants(){
    return restaurantRepo.findAll();
  }

  @GetMapping("/restaurants/{id}")
  public ResponseEntity<Map<String,Object>> restaurantDetails(@PathVariable Long id){
    Optional<Restaurant> r = restaurantRepo.findById(id);
    if (r.isEmpty()) return ResponseEntity.notFound().build();
    List<MenuItem> menu = menuRepo.findByRestaurant(r.get());
    Map<String,Object> payload = new HashMap<>();
    payload.put("restaurant", r.get());
    payload.put("menu", menu);
    return ResponseEntity.ok(payload);
  }
}
