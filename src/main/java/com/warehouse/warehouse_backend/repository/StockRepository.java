package com.warehouse.warehouse_backend.repository;

import com.warehouse.warehouse_backend.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {

    List<Stock> findByProductId(Long productId);

    List<Stock> findByProductIdAndMovementType(Long productId, String movementType);
    
    List<Stock> findAllByOrderByUpdatedAtDesc();

}