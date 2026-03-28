package dev.krishvora09.Cartify.repo;

import dev.krishvora09.Cartify.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepo extends JpaRepository<Product, Integer> {

    Page<Product> findByCategoryIgnoreCase(String category, Pageable pageable);

    @Query("SELECT p from Product p WHERE " +
            "LOWER(p.name) LIKE LOWER (CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.brand) LIKE LOWER (CONCAT('%', :keyword, '%')) OR " +
            "LOWER(p.category) LIKE LOWER (CONCAT('%', :keyword, '%'))")
    List<Product> searchProducts(String keyword);
}
