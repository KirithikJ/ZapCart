package com.example.zapcart.controller;

import com.example.zapcart.model.OrderList;
import com.example.zapcart.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/add")
    public OrderList addOrder(@RequestBody OrderList order) {
        return orderRepository.save(order);
    }

    @GetMapping
    public List<OrderList> getOrders() {
        return orderRepository.findAll();
    }
    
    
}
