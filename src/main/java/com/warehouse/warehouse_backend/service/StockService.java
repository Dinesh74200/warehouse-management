package com.warehouse.warehouse_backend.service;

import com.warehouse.warehouse_backend.model.Stock;
import com.warehouse.warehouse_backend.model.Product;
import com.warehouse.warehouse_backend.repository.StockRepository;
import com.warehouse.warehouse_backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StockService {

    @Autowired
    private StockRepository stockRepository;

    @Autowired
    private ProductRepository productRepository;

    public Stock addStockMovement(Long productId, Stock.MovementType type, int quantity) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new RuntimeException("Product not found!"));

        if (type == Stock.MovementType.IN) {
            product.setQuantity(product.getQuantity() + quantity);
        } else {
            if (product.getQuantity() < quantity) {
                throw new RuntimeException("Insufficient stock!");
            }
            product.setQuantity(product.getQuantity() - quantity);
        }

        productRepository.save(product);

        Stock stock = new Stock();
        stock.setProduct(product);
        stock.setMovementType(type);
        stock.setQuantity(quantity);
        return stockRepository.save(stock);
    }

    public List<Stock> getStockByProduct(Long productId) {
        return stockRepository.findByProductId(productId);
    }

    public List<Stock> getAllStock() {
        return stockRepository.findAllByOrderByUpdatedAtDesc();
    }
}