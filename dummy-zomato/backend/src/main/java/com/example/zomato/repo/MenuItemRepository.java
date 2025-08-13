
package com.example.zomato.repo;
import com.example.zomato.model.MenuItem;
import com.example.zomato.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
  List<MenuItem> findByRestaurant(Restaurant restaurant);
}
