package com.warehouse.warehouse_backend.controller;

import com.warehouse.warehouse_backend.model.Stock;
import com.warehouse.warehouse_backend.service.StockService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "*")
public class StockController {

    @Autowired
    private StockService stockService;

    @PostMapping("/{productId}")
    public ResponseEntity<Stock> addStock(
            @PathVariable Long productId,
            @RequestParam String type,
            @RequestParam int quantity) {
        try {
            Stock.MovementType movementType = Stock.MovementType.valueOf(type.toUpperCase());
            Stock stock = stockService.addStockMovement(productId, movementType, quantity);
            return ResponseEntity.ok(stock);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public List<Stock> getAllStock() {
        return stockService.getAllStock();
    }

    @GetMapping("/{productId}")
    public List<Stock> getStockByProduct(@PathVariable Long productId) {
        return stockService.getStockByProduct(productId);
    }
}
